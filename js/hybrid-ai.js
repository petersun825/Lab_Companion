// hybrid-ai.js: every AI call in the app goes through this file.
//
// Main path: Firebase AI Logic hybrid inference. Prompts run on Chrome's
// built-in Gemini Nano when it is ready, and fall back to Gemini in the cloud
// when it is not (or the other way round, depending on the mode).
//
// Local path: if Firebase is not configured yet (or its SDK cannot load because
// the lab is offline), the app talks to Chrome's Prompt API directly, so the
// on-device helper still works with no internet at all.

import {
  firebaseConfig,
  appCheckSiteKey,
  appCheckProvider,
  cloudModel,
  FIREBASE_SDK_VERSION,
} from "./firebase-config.js";

export const Mode = {
  PREFER_ON_DEVICE: "prefer_on_device",
  ONLY_ON_DEVICE: "only_on_device",
  PREFER_IN_CLOUD: "prefer_in_cloud",
  ONLY_IN_CLOUD: "only_in_cloud",
};

export const Source = { ON_DEVICE: "on_device", IN_CLOUD: "in_cloud" };

// Languages Chrome's on-device model accepts (Chrome 149+). Older Chrome
// versions support English only; availability() tells us which applies.
const ON_DEVICE_LANGS = ["en", "es", "ja", "de", "fr"];

export class AIError extends Error {
  /** code: "unavailable" | "needs_download" | "offline" | "cloud_not_configured" | "language" | "failed" */
  constructor(code, message, cause) {
    super(message || code);
    this.code = code;
    this.cause = cause;
  }
}

const SDK_BASE = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`;
let firebasePromise = null;
const modelCache = new Map();
const listeners = new Set();
let downloadState = { active: false, progress: 0 };

export function isFirebaseConfigured() {
  return Boolean(firebaseConfig && firebaseConfig.apiKey && firebaseConfig.projectId);
}

export function hasPromptAPI() {
  return typeof self !== "undefined" && "LanguageModel" in self;
}

function isLocalhost() {
  return ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
}

/** Loads Firebase (app, App Check, AI Logic) from the CDN once. Returns null if unavailable. */
export async function loadFirebase() {
  if (!isFirebaseConfigured()) return null;
  if (!firebasePromise) {
    firebasePromise = (async () => {
      const [appMod, aiMod, checkMod] = await Promise.all([
        import(`${SDK_BASE}/firebase-app.js`),
        import(`${SDK_BASE}/firebase-ai.js`),
        import(`${SDK_BASE}/firebase-app-check.js`),
      ]);
      const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(firebaseConfig);

      // Firebase AI Logic enforces App Check. On localhost we use the debug
      // provider: the token prints in the console once, and you register it in
      // Firebase console > App Check > Manage debug tokens.
      if (isLocalhost()) self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
      if (appCheckSiteKey || isLocalhost()) {
        const Provider =
          appCheckProvider === "v3" ? checkMod.ReCaptchaV3Provider : checkMod.ReCaptchaEnterpriseProvider;
        try {
          checkMod.initializeAppCheck(app, {
            provider: new Provider(appCheckSiteKey || "debug-only"),
            isTokenAutoRefreshEnabled: true,
          });
        } catch (err) {
          console.warn("[ai] App Check setup failed", err);
        }
      } else {
        console.warn("[ai] No App Check site key set: cloud requests will be rejected.");
      }

      const ai = aiMod.getAI(app, { backend: new aiMod.GoogleAIBackend() });
      return { app, appMod, ai, sdk: aiMod, base: SDK_BASE };
    })().catch((err) => {
      console.warn("[ai] Could not load Firebase, using Chrome's on-device model directly", err);
      firebasePromise = null;
      return null;
    });
  }
  return firebasePromise;
}

// Haitian Creole is not an on-device language, so on-device it falls back to
// French, the closest supported language.
function onDeviceLang(l) {
  return ON_DEVICE_LANGS.includes(l) ? l : l === "ht" ? "fr" : "en";
}

function onDeviceLanguages(lang, inputLangs, outputLang) {
  const out = onDeviceLang(outputLang || lang);
  const inputs = [...new Set(["en", out, ...(inputLangs || []).map(onDeviceLang)])];
  return { inputs, out };
}

function buildCreateOptions({ lang = "en", inputLangs, outputLang, system, includeSystem = true }) {
  const { inputs, out } = onDeviceLanguages(lang, inputLangs, outputLang);
  const options = {
    expectedInputs: [{ type: "text", languages: inputs }],
    expectedOutputs: [{ type: "text", languages: [out] }],
  };
  if (system && includeSystem) {
    options.initialPrompts = [{ role: "system", content: [{ type: "text", value: system }] }];
  }
  return options;
}

function normalizeSource(value) {
  if (!value) return null;
  const v = String(value).toLowerCase();
  if (v.includes("device")) return Source.ON_DEVICE;
  if (v.includes("cloud")) return Source.IN_CLOUD;
  return null;
}

function getFirebaseModel(fb, { mode, lang, inputLangs, outputLang, system, schema, temperature, maxOutputTokens }) {
  const key = JSON.stringify([mode, lang, inputLangs, outputLang, system, schema ? JSON.stringify(schema) : "", temperature, maxOutputTokens]);
  if (modelCache.has(key)) return modelCache.get(key);
  const generationConfig = {};
  if (typeof temperature === "number") generationConfig.temperature = temperature;
  if (maxOutputTokens) generationConfig.maxOutputTokens = maxOutputTokens;
  if (schema) {
    generationConfig.responseMimeType = "application/json";
    generationConfig.responseSchema = schema;
  }
  const model = fb.sdk.getGenerativeModel(fb.ai, {
    mode,
    inCloudParams: {
      model: cloudModel,
      // The on-device path ignores systemInstruction, so the same text is also
      // passed as a system initialPrompt in onDeviceParams below.
      ...(system ? { systemInstruction: system } : {}),
      generationConfig,
    },
    onDeviceParams: {
      createOptions: buildCreateOptions({ lang, inputLangs, outputLang, system }),
      ...(schema ? { promptOptions: { responseConstraint: schema } } : {}),
    },
  });
  modelCache.set(key, model);
  return model;
}

/** Text of a streamed chunk, tolerating SDK shape differences. */
function chunkText(chunk) {
  try {
    if (typeof chunk === "string") return chunk;
    if (chunk && typeof chunk.text === "function") return chunk.text();
  } catch (_) {
    /* empty chunk */
  }
  return "";
}

/** Chrome's stream chunks are deltas; very old builds sent the full text so far. */
function appendChunk(full, piece) {
  if (!piece) return full;
  if (full && piece.length > full.length && piece.startsWith(full)) return piece;
  return full + piece;
}

export function parseJSON(text) {
  if (!text) return null;
  let t = String(text).trim();
  t = t.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  try {
    return JSON.parse(t);
  } catch (_) {
    const start = t.indexOf("{");
    const end = t.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(t.slice(start, end + 1));
      } catch (_) {
        return null;
      }
    }
    return null;
  }
}

/** Availability of the on-device model for a language, straight from Chrome. */
export async function onDeviceAvailability(lang = "en", inputLangs, outputLang) {
  if (!hasPromptAPI()) return "no-api";
  try {
    return await self.LanguageModel.availability(buildCreateOptions({ lang, inputLangs, outputLang, includeSystem: false }));
  } catch (err) {
    console.warn("[ai] availability() failed", err);
    return "unavailable";
  }
}

/**
 * A snapshot of what the helper can do right now.
 * onDevice: "available" | "downloadable" | "downloading" | "unavailable" | "no-api"
 */
export async function getStatus(lang = "en") {
  const onDevice = await onDeviceAvailability(lang);
  const online = navigator.onLine;
  const cloudConfigured = isFirebaseConfigured();
  return {
    onDevice,
    online,
    cloudConfigured,
    cloudReady: cloudConfigured && online,
    download: { ...downloadState },
  };
}

export function onStatusChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit() {
  for (const fn of listeners) {
    try {
      fn({ ...downloadState });
    } catch (_) {
      /* ignore listener errors */
    }
  }
}

/**
 * Downloads the on-device model if needed. Chrome requires this to start from
 * a user action, such as a button click.
 */
export async function prepareOnDevice(lang = "en", onProgress) {
  const report = (p) => {
    downloadState = { active: p < 1, progress: p };
    emit();
    if (onProgress) onProgress(p);
  };
  const fb = await loadFirebase();
  if (fb) {
    const model = getFirebaseModel(fb, { mode: Mode.PREFER_ON_DEVICE, lang });
    report(0);
    await model.initializeDeviceModel((val) => report(Math.max(0, Math.min(1, Number(val) || 0))));
    report(1);
    return onDeviceAvailability(lang);
  }
  if (!hasPromptAPI()) throw new AIError("unavailable", "This browser has no on-device model.");
  const options = buildCreateOptions({ lang, includeSystem: false });
  const avail = await self.LanguageModel.availability(options);
  if (avail === "unavailable") throw new AIError("unavailable", "This computer cannot run the on-device model.");
  report(avail === "available" ? 1 : 0);
  const session = await self.LanguageModel.create({
    ...options,
    monitor(m) {
      m.addEventListener("downloadprogress", (e) => report(Math.max(0, Math.min(1, e.loaded))));
    },
  });
  session.destroy();
  report(1);
  return "available";
}

async function generateDirect({ prompt, system, lang, inputLangs, outputLang, schema, onToken, mode, signal }) {
  if (mode === Mode.ONLY_IN_CLOUD) {
    throw new AIError("cloud_not_configured", "Cloud AI is not set up yet.");
  }
  if (!hasPromptAPI()) throw new AIError("unavailable", "No on-device model in this browser.");
  const options = buildCreateOptions({ lang, inputLangs, outputLang, system });
  const { initialPrompts, ...core } = options;
  const avail = await self.LanguageModel.availability(core);
  if (avail === "unavailable") {
    // If English alone would work, the problem is the language, not the computer.
    const englishOnly = await self.LanguageModel.availability(buildCreateOptions({ lang: "en", includeSystem: false })).catch(() => "unavailable");
    const nonEnglish = lang !== "en" || (inputLangs || []).some((l) => l !== "en") || (outputLang && outputLang !== "en");
    throw new AIError(nonEnglish && englishOnly !== "unavailable" ? "language" : "unavailable", "On-device model unavailable for this request.");
  }
  if (avail !== "available") {
    throw new AIError("needs_download", "The on-device model is not downloaded yet.");
  }
  const session = await self.LanguageModel.create({ ...options, ...(signal ? { signal } : {}) });
  try {
    const promptOptions = {};
    if (schema) promptOptions.responseConstraint = schema;
    if (signal) promptOptions.signal = signal;
    if (onToken && !schema) {
      let text = "";
      const stream = session.promptStreaming(prompt, promptOptions);
      for await (const piece of stream) {
        text = appendChunk(text, String(piece));
        onToken(text);
      }
      return { text, source: Source.ON_DEVICE };
    }
    const text = await session.prompt(prompt, promptOptions);
    return { text, source: Source.ON_DEVICE };
  } finally {
    session.destroy();
  }
}

async function generateFirebase(fb, { prompt, system, lang, inputLangs, outputLang, schema, onToken, mode, temperature, maxOutputTokens }) {
  const model = getFirebaseModel(fb, { mode, lang, inputLangs, outputLang, system, schema, temperature, maxOutputTokens });
  // Predict the source in case the SDK response does not carry it.
  let predicted = null;
  if (mode === Mode.ONLY_ON_DEVICE) predicted = Source.ON_DEVICE;
  else if (mode === Mode.ONLY_IN_CLOUD) predicted = Source.IN_CLOUD;
  else if (mode === Mode.PREFER_ON_DEVICE) {
    predicted = (await onDeviceAvailability(lang, inputLangs, outputLang)) === "available" ? Source.ON_DEVICE : Source.IN_CLOUD;
  } else predicted = navigator.onLine ? Source.IN_CLOUD : Source.ON_DEVICE;

  if (onToken && !schema) {
    const result = await model.generateContentStream(prompt);
    let text = "";
    for await (const chunk of result.stream) {
      text = appendChunk(text, chunkText(chunk));
      onToken(text);
    }
    let final = null;
    try {
      final = await result.response;
    } catch (_) {
      /* stream already consumed */
    }
    const source = normalizeSource(final?.inferenceSource ?? result.inferenceSource) || predicted;
    return { text: text || (final ? chunkText(final) : ""), source };
  }
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const source = normalizeSource(result.response.inferenceSource ?? result.inferenceSource) || predicted;
  return { text, source };
}

/**
 * Generate text (or JSON when `schema` is given).
 * opts: { prompt, system, lang, inputLangs, outputLang, mode, schema, onToken, temperature, maxOutputTokens, signal }
 *   lang: the answer language ("en", "fr", "ht"...). inputLangs: extra languages the prompt contains.
 * returns: { text, json, source, ms }
 */
export async function generate(opts) {
  const started = performance.now();
  const options = { lang: "en", mode: Mode.PREFER_ON_DEVICE, ...opts };
  let out;
  const fb = await loadFirebase();
  if (fb) {
    try {
      out = await generateFirebase(fb, options);
    } catch (err) {
      // Offline with no usable cloud: try Chrome's model directly before giving up.
      if (
        options.mode !== Mode.ONLY_IN_CLOUD &&
        hasPromptAPI() &&
        (await onDeviceAvailability(options.lang, options.inputLangs, options.outputLang)) === "available"
      ) {
        out = await generateDirect(options);
      } else if (!navigator.onLine) {
        throw new AIError("offline", "No internet and no on-device model.", err);
      } else {
        throw new AIError("failed", err?.message || "The AI request failed.", err);
      }
    }
  } else {
    try {
      out = await generateDirect(options);
    } catch (err) {
      if (err instanceof AIError) throw err;
      throw new AIError("failed", err?.message || "The AI request failed.", err);
    }
  }
  const ms = Math.round(performance.now() - started);
  const json = options.schema ? parseJSON(out.text) : null;
  if (options.schema && !json) throw new AIError("failed", "The AI answer was not valid JSON.");
  return { ...out, json, ms };
}
