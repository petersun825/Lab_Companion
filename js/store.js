// Learners, progress and settings, saved in this browser only.
// Nothing here is sent anywhere.

const KEY = "lab-companion.v1";

const DEFAULTS = {
  lang: (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en",
  learners: [],
  current: null, // learner id, "guest", or null (show the picker)
  progress: {},
  work: {}, // Workshop documents, by learner id then tool
  settings: {
    mode: "prefer_on_device",
    answerLang: "app", // "app" | "en" | "fr" | "ht"
    audience: "children", // "children" | "teens" | "adults"
    keyboard: "qwerty", // "qwerty" | "azerty"
  },
};

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const saved = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULTS),
      ...saved,
      settings: { ...DEFAULTS.settings, ...(saved.settings || {}) },
    };
  } catch (_) {
    return structuredClone(DEFAULTS);
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (_) {
    /* storage full or blocked: keep working in memory */
  }
}

export function get() {
  return state;
}

export function setLangPref(lang) {
  state.lang = lang;
  save();
}

export function setSetting(key, value) {
  state.settings[key] = value;
  save();
}

export function addLearner(name) {
  const clean = String(name || "").trim().slice(0, 30);
  if (!clean) return null;
  const id = `l${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  state.learners.push({ id, name: clean });
  state.current = id;
  save();
  return id;
}

export function removeLearner(id) {
  state.learners = state.learners.filter((l) => l.id !== id);
  delete state.progress[id];
  delete state.work[id];
  if (state.current === id) state.current = null;
  save();
}

export function resetProgress(id) {
  delete state.progress[id];
  save();
}

export function setCurrent(id) {
  state.current = id;
  save();
}

export function currentLearner() {
  if (state.current === "guest") return { id: "guest", name: null };
  return state.learners.find((l) => l.id === state.current) || null;
}

function mine() {
  const id = state.current || "guest";
  if (!state.progress[id]) state.progress[id] = { lessons: {}, typingBest: 0, mouseBest: 0, lastLesson: null };
  return state.progress[id];
}

export function lessonProgress(lessonId) {
  return mine().lessons[lessonId] || { seen: [], quizBest: null, done: false };
}

export function markSectionSeen(lessonId, index) {
  const p = mine();
  const lp = p.lessons[lessonId] || { seen: [], quizBest: null, done: false };
  if (!lp.seen.includes(index)) lp.seen.push(index);
  p.lessons[lessonId] = lp;
  p.lastLesson = lessonId;
  save();
}

export function recordQuiz(lessonId, score) {
  const p = mine();
  const lp = p.lessons[lessonId] || { seen: [], quizBest: null, done: false };
  lp.quizBest = Math.max(lp.quizBest ?? 0, score);
  p.lessons[lessonId] = lp;
  save();
}

export function markLessonDone(lessonId) {
  const p = mine();
  const lp = p.lessons[lessonId] || { seen: [], quizBest: null, done: false };
  lp.done = true;
  p.lessons[lessonId] = lp;
  save();
}

export function lastLesson() {
  return mine().lastLesson;
}

export function recordTyping(wpm) {
  const p = mine();
  p.typingBest = Math.max(p.typingBest || 0, wpm);
  save();
  return p.typingBest;
}

export function recordMouse(seconds) {
  const p = mine();
  p.mouseBest = p.mouseBest ? Math.min(p.mouseBest, seconds) : seconds;
  save();
  return p.mouseBest;
}

export function bests() {
  const p = mine();
  return { typing: p.typingBest || 0, mouse: p.mouseBest || 0 };
}

/* Workshop work (documents, sheets, slides, programs). Resetting a learner's
   lesson progress keeps their work; removing the learner deletes it. */

export function getWork(tool) {
  const id = state.current || "guest";
  return (state.work[id] && state.work[id][tool]) || null;
}

export function saveWork(tool, data) {
  const id = state.current || "guest";
  if (!state.work[id]) state.work[id] = {};
  if (data == null) delete state.work[id][tool];
  else state.work[id][tool] = data;
  save();
}
