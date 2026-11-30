// Mouse and typing practice. Both work with no AI and no internet.

import { icon } from "./icons.js";

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* ----------------------------- Mouse practice ----------------------------- */

export function mountMouse(root, { t, best, onFinish }) {
  const STAGES = [
    { id: "click", goal: 5 },
    { id: "double", goal: 3 },
    { id: "right", goal: 3 },
    { id: "drag", goal: 3 },
    { id: "scroll", goal: 1 },
  ];
  let stage = -1;
  let count = 0;
  let started = 0;
  let cleanup = [];

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function clear() {
    cleanup.forEach((fn) => fn());
    cleanup = [];
  }

  function on(el, ev, fn, opts) {
    el.addEventListener(ev, fn, opts);
    cleanup.push(() => el.removeEventListener(ev, fn, opts));
  }

  function shell(instruction, hint = "") {
    const s = STAGES[stage];
    root.innerHTML = `
      <div class="mouse-head">
        <p class="step-count">${esc(t("mStep", { n: stage + 1, total: STAGES.length }))}</p>
        <p class="instruction">${esc(instruction)}</p>
        ${hint ? `<p class="hint">${esc(hint)}</p>` : ""}
        <div class="pips" aria-hidden="true">${Array.from({ length: s.goal }, (_, i) => `<span class="pip ${i < count ? "on" : ""}"></span>`).join("")}</div>
      </div>
      <div class="arena" data-arena></div>`;
    return root.querySelector("[data-arena]");
  }

  function place(el, arena) {
    const pad = 12;
    const w = arena.clientWidth - el.offsetWidth - pad * 2;
    const h = arena.clientHeight - el.offsetHeight - pad * 2;
    el.style.left = `${pad + Math.random() * Math.max(0, w)}px`;
    el.style.top = `${pad + Math.random() * Math.max(0, h)}px`;
  }

  function progress() {
    count += 1;
    if (count >= STAGES[stage].goal) {
      next();
    } else {
      render();
    }
  }

  function next() {
    stage += 1;
    count = 0;
    if (stage >= STAGES.length) return finish();
    render();
  }

  function render() {
    clear();
    const id = STAGES[stage].id;
    if (id === "click") {
      const arena = shell(t("mClick"));
      arena.innerHTML = `<button type="button" class="target sun-target" aria-label="sun">${icon("sun", "icon big")}</button>`;
      const b = arena.firstElementChild;
      place(b, arena);
      on(b, "click", progress);
    } else if (id === "double") {
      const arena = shell(t("mDouble"), t("mDoubleHint"));
      arena.innerHTML = `<button type="button" class="target folder-target" aria-label="folder">${icon("folder", "icon big")}</button>`;
      const b = arena.firstElementChild;
      place(b, arena);
      on(b, "dblclick", () => {
        b.classList.add("opened");
        b.insertAdjacentHTML("beforeend", `<span class="flash">${esc(t("mOpened"))}</span>`);
        setTimeout(progress, reduceMotion ? 50 : 450);
      });
    } else if (id === "right") {
      const arena = shell(t("mRight"), t("mRightHint"));
      arena.innerHTML = `<div class="target square-target" tabindex="0" aria-label="square"></div>
        <div class="ctx-menu" role="menu" hidden>
          <button type="button" role="menuitem" data-c="#d64541">${esc(t("red"))}</button>
          <button type="button" role="menuitem" data-c="#2f5bd3">${esc(t("blue"))}</button>
          <button type="button" role="menuitem" data-c="#2e8b57">${esc(t("green"))}</button>
        </div>`;
      const sq = arena.querySelector(".square-target");
      const menu = arena.querySelector(".ctx-menu");
      place(sq, arena);
      on(sq, "contextmenu", (e) => {
        e.preventDefault();
        const r = arena.getBoundingClientRect();
        menu.hidden = false;
        const x = Math.min(e.clientX - r.left, arena.clientWidth - 150);
        const y = Math.min(e.clientY - r.top, arena.clientHeight - 130);
        menu.style.left = `${x}px`;
        menu.style.top = `${y}px`;
        menu.querySelector("button").focus();
      });
      on(menu, "click", (e) => {
        const btn = e.target.closest("button[data-c]");
        if (!btn) return;
        sq.style.background = btn.dataset.c;
        menu.hidden = true;
        setTimeout(progress, reduceMotion ? 50 : 350);
      });
    } else if (id === "drag") {
      const arena = shell(t("mDrag"));
      const left = STAGES[stage].goal - count;
      arena.innerHTML = `
        <div class="drop-folder" data-drop>${icon("folder", "icon huge")}</div>
        ${Array.from({ length: left }, (_, i) => `<div class="file-chip" data-file style="top:${30 + i * 78}px">${icon("page")}<span>${esc(t("fileN", { n: count + i + 1 }))}</span></div>`).join("")}`;
      const drop = arena.querySelector("[data-drop]");
      arena.querySelectorAll("[data-file]").forEach((chip) => {
        let sx = 0;
        let sy = 0;
        let dragging = false;
        on(chip, "pointerdown", (e) => {
          if (e.button !== 0) return;
          dragging = true;
          sx = e.clientX;
          sy = e.clientY;
          chip.setPointerCapture(e.pointerId);
          chip.classList.add("dragging");
        });
        on(chip, "pointermove", (e) => {
          if (!dragging) return;
          chip.style.transform = `translate(${e.clientX - sx}px, ${e.clientY - sy}px)`;
          const a = chip.getBoundingClientRect();
          const b = drop.getBoundingClientRect();
          const over = a.left + a.width / 2 > b.left && a.left + a.width / 2 < b.right && a.top + a.height / 2 > b.top && a.top + a.height / 2 < b.bottom;
          drop.classList.toggle("over", over);
        });
        on(chip, "pointerup", () => {
          if (!dragging) return;
          dragging = false;
          chip.classList.remove("dragging");
          if (drop.classList.contains("over")) {
            drop.classList.remove("over");
            chip.remove();
            progress();
          } else {
            chip.style.transform = "";
          }
        });
      });
    } else if (id === "scroll") {
      const arena = shell(t("mScroll"));
      const filler = Array.from({ length: 14 }, (_, i) => `<p class="scroll-line">${icon(i % 3 === 2 ? "cloud" : "down")}</p>`).join("");
      arena.innerHTML = `<div class="scroll-box" tabindex="0">${filler}<button type="button" class="target star-target" aria-label="star">${icon("star", "icon big")}</button></div>`;
      on(arena.querySelector(".star-target"), "click", progress);
    }
  }

  function finish() {
    clear();
    const seconds = Math.round((performance.now() - started) / 1000);
    const newBest = onFinish ? onFinish(seconds) : seconds;
    root.innerHTML = `
      <div class="mouse-done">
        ${icon("star", "icon huge")}
        <p class="instruction">${esc(t("mDone", { s: seconds }))}</p>
        <p class="hint">${esc(t("bestTime", { s: newBest }))}</p>
        <button type="button" class="btn primary" data-restart>${esc(t("tryAgain"))}</button>
      </div>`;
    root.querySelector("[data-restart]").addEventListener("click", begin);
  }

  function begin() {
    stage = -1;
    count = 0;
    started = performance.now();
    next();
  }

  root.innerHTML = `
    <div class="mouse-done">
      ${icon("mouse", "icon huge")}
      <p class="instruction">${esc(t("mouseDesc"))}</p>
      ${best ? `<p class="hint">${esc(t("bestTime", { s: best }))}</p>` : ""}
      <button type="button" class="btn primary" data-start>${esc(t("start"))}</button>
    </div>`;
  root.querySelector("[data-start]").addEventListener("click", begin);

  return () => clear();
}

/* ----------------------------- Typing practice ---------------------------- */

const LINES = {
  home: {
    qwerty: ["asdf jkl;", "fjfj dkdk slsl a;a;", "a sad lad", "dad has a salad", "all lads ask dad", "a glass flask"],
    azerty: ["qsdf jklm", "fjfj dkdk slsl qmqm", "gh gh hg hg", "qs df jk lm", "sdf lkj sdf lkj", "fg hj fg hj"],
  },
  words: {
    en: ["mouse screen file", "save click folder", "open close drag drop", "solar panel battery", "keyboard space bar", "type undo paste copy"],
    fr: ["souris écran fichier", "clic dossier clavier", "ouvrir fermer glisser", "panneau solaire batterie", "élève école été", "copier coller annuler"],
  },
  sentences: {
    en: [
      "Save your work before you shut down.",
      "The mouse moves the pointer on the screen.",
      "A folder keeps your files tidy.",
      "Never share your password with a stranger.",
      "The sun gives power to our solar panels.",
    ],
    fr: [
      "Enregistre ton travail avant d'éteindre.",
      "La souris déplace le pointeur sur l'écran.",
      "Un dossier range bien tes fichiers.",
      "Ne donne jamais ton mot de passe à un inconnu.",
      "Le soleil donne de l'énergie aux panneaux solaires.",
    ],
  },
};

export function cleanTypingLine(text) {
  return String(text || "")
    .split("\n")[0]
    .replace(/[’‘]/g, "'")
    .replace(/[“”«»"]/g, "")
    .replace(/ /g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 140);
}

export function mountTyping(root, { t, lang, layout, best, getHelperLine, onLayoutChange, onResult }) {
  let level = "home";
  let index = 0;
  let target = "";
  let errors = 0;
  let firstKeyAt = 0;
  let topic = 0;
  let busy = false;

  const topics = t("topics");

  function pool() {
    if (level === "home") return LINES.home[layout] || LINES.home.qwerty;
    const byLang = LINES[level];
    return byLang[lang] || byLang.en;
  }

  function renderTarget(typed = "") {
    const out = [];
    for (let i = 0; i < target.length; i++) {
      const ch = target[i];
      const shown = ch === " " ? "&nbsp;" : esc(ch);
      let cls = "pending";
      if (i < typed.length) cls = typed[i] === ch ? "ok" : "bad";
      else if (i === typed.length) cls = "cursor";
      out.push(`<span class="${cls}">${shown}</span>`);
    }
    return out.join("");
  }

  async function loadLine() {
    errors = 0;
    firstKeyAt = 0;
    if (level === "helper") {
      if (!getHelperLine) return;
      busy = true;
      draw(t("tMakingLine"));
      try {
        target = cleanTypingLine(await getHelperLine(topics[topic % topics.length]));
        if (!target) throw new Error("empty");
      } catch (err) {
        busy = false;
        draw(null, err);
        return;
      }
      busy = false;
    } else {
      const lines = pool();
      target = lines[index % lines.length];
    }
    draw();
  }

  function draw(loadingText = null, error = null) {
    const levels = [
      ["home", t("tHome")],
      ["words", t("tWords")],
      ["sentences", t("tSentences")],
      ...(getHelperLine ? [["helper", t("tHelper")]] : []),
    ];
    root.innerHTML = `
      <div class="typing-controls">
        <div class="seg" role="group" aria-label="${esc(t("tLevel"))}">
          ${levels.map(([id, label]) => `<button type="button" class="seg-btn ${id === level ? "on" : ""}" data-level="${id}" aria-pressed="${id === level}">${esc(label)}</button>`).join("")}
        </div>
        <label class="inline-field">${esc(t("keyboardLayout"))}
          <select data-layout>
            <option value="qwerty" ${layout === "qwerty" ? "selected" : ""}>QWERTY</option>
            <option value="azerty" ${layout === "azerty" ? "selected" : ""}>AZERTY</option>
          </select>
        </label>
        ${level === "helper" ? `<label class="inline-field">${esc(t("tTopic"))}
          <select data-topic>${topics.map((tp, i) => `<option value="${i}" ${i === topic % topics.length ? "selected" : ""}>${esc(tp)}</option>`).join("")}</select>
        </label>` : ""}
      </div>
      <div class="typing-card">
        ${
          loadingText
            ? `<p class="target-line loading">${esc(loadingText)}<span class="dots"></span></p>`
            : error
              ? `<p class="ai-error">${esc(error.userMessage || error.message)}</p>`
              : `<p class="target-line" aria-live="off" data-target>${renderTarget("")}</p>
                 <input class="typing-input" data-input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(t("tTypeHere"))}" placeholder="${esc(t("tTypeHere"))}">
                 <p class="typing-result" data-result aria-live="polite"></p>`
        }
        <p class="hint">${esc(t("tTip"))}${best ? ` ${esc(t("bestSpeed", { wpm: best }))}` : ""}</p>
      </div>`;

    root.querySelectorAll("[data-level]").forEach((b) =>
      b.addEventListener("click", () => {
        if (busy) return;
        level = b.dataset.level;
        index = 0;
        loadLine();
      }),
    );
    root.querySelector("[data-layout]").addEventListener("change", (e) => {
      layout = e.target.value;
      if (onLayoutChange) onLayoutChange(layout);
      if (level === "home") {
        index = 0;
        loadLine();
      }
    });
    const topicSel = root.querySelector("[data-topic]");
    if (topicSel)
      topicSel.addEventListener("change", (e) => {
        topic = Number(e.target.value);
        loadLine();
      });

    const input = root.querySelector("[data-input]");
    if (!input) return;
    const targetEl = root.querySelector("[data-target]");
    const resultEl = root.querySelector("[data-result]");
    let prev = "";
    input.addEventListener("input", () => {
      const v = input.value.replace(/[’‘]/g, "'");
      if (!firstKeyAt && v.length) firstKeyAt = performance.now();
      if (v.length > prev.length) {
        const i = v.length - 1;
        if (v[i] !== target[i]) errors += 1;
      }
      prev = v;
      targetEl.innerHTML = renderTarget(v);
      if (v.length >= target.length) finishLine(v, input, resultEl);
    });
    input.focus();
  }

  function finishLine(value, input, resultEl) {
    input.disabled = true;
    const minutes = Math.max((performance.now() - firstKeyAt) / 60000, 1 / 600);
    const wpm = Math.round(target.length / 5 / minutes);
    const acc = Math.max(0, Math.round(((target.length - errors) / target.length) * 100));
    const newBest = onResult ? onResult(wpm, acc) : wpm;
    best = newBest;
    resultEl.innerHTML = `${esc(t("tSpeed", { wpm }))}. ${esc(t("tAccuracy", { acc }))}. <button type="button" class="btn small" data-next>${esc(t("tNext"))}</button>`;
    const nextBtn = resultEl.querySelector("[data-next]");
    nextBtn.addEventListener("click", () => {
      index += 1;
      if (level === "helper") topic += 0;
      loadLine();
    });
    nextBtn.focus();
  }

  loadLine();
}
