// The Workshop: four small editors where learners make their own work, each
// with the AI helper beside it.
//
//   write   a document, like LibreOffice Writer or Microsoft Word
//   sheet   a spreadsheet, like LibreOffice Calc or Microsoft Excel
//   slides  a presentation, like LibreOffice Impress or Microsoft PowerPoint
//   code    a first programming language that draws with a pen
//
// The helper coaches: it checks, explains and suggests, and the learner does
// the work. Work is saved in this browser and can be saved as a real
// LibreOffice file (.odt, .ods, .odp).
//
// app.js passes in `ctx`: { t, lang, esc, icon, load, save, ask, confirmTwice }.

import { run, COLORS } from "./turtle.js";
import { evaluateAll, display, cellName, colName, COLS, ROWS, toOpenFormula, toCSV } from "./sheet-engine.js";
import { buildODT, buildODS, buildODP, download, fileName, ODF_MIME } from "./odf.js";

export const TOOLS = [
  { id: "write", icon: "page", libre: "LibreOffice Writer", ms: "Microsoft Word", ext: "odt" },
  { id: "sheet", icon: "table", libre: "LibreOffice Calc", ms: "Microsoft Excel", ext: "ods" },
  { id: "slides", icon: "slides", libre: "LibreOffice Impress", ms: "Microsoft PowerPoint", ext: "odp" },
  { id: "code", icon: "code" },
];

export function getTool(id) {
  return TOOLS.find((tool) => tool.id === id) || null;
}

const MAX_CONTEXT = 3000; // characters of the learner's work sent to the helper

const clip = (text, max = MAX_CONTEXT) => (text.length > max ? `${text.slice(0, max)}\n[...]` : text);
const countWords = (text) => (String(text).trim().match(/\S+/g) || []).length;

function debounce(fn, ms) {
  let timer = null;
  const wrapped = () => {
    clearTimeout(timer);
    timer = setTimeout(fn, ms);
  };
  wrapped.flush = () => {
    clearTimeout(timer);
    fn();
  };
  return wrapped;
}

/* ------------------------------ shared layout ----------------------------- */

/**
 * Draws the frame around an editor: title, toolbar, work area, the LibreOffice
 * note and the helper panel. Returns the pieces the editor fills in.
 */
function frame(root, tool, ctx, { toolbar = "", work, actions, askPlaceholder, title }) {
  const { t, esc, icon } = ctx;
  root.innerHTML = `
    <div class="studio">
      <div class="studio-main">
        <div class="studio-bar">
          <label class="studio-title"><span class="sr-only">${esc(t("wTitle"))}</span>
            <input data-title maxlength="60" autocomplete="off" placeholder="${esc(t("wTitlePlaceholder"))}" value="${esc(title || "")}">
          </label>
          <span class="saved" data-saved role="status"></span>
          <button type="button" class="btn ghost small" data-new>${icon("refresh")}<span>${esc(t("wNew"))}</span></button>
        </div>
        ${toolbar ? `<div class="toolbar" role="toolbar" aria-label="${esc(t(`tool_${tool.id}`))}" data-toolbar>${toolbar}</div>` : ""}
        <div data-work>${work}</div>
        ${
          tool.libre
            ? `<div class="libre-tip">
                ${icon("office", "icon big")}
                <div>
                  <p>${esc(t("wLibreTip", { libre: tool.libre, ms: tool.ms }))}</p>
                  <div class="libre-actions" data-exports>
                    <button type="button" class="btn ghost small" data-export="odf">${icon("download")}<span>${esc(t("wSaveOdf", { ext: tool.ext }))}</span></button>
                  </div>
                </div>
              </div>`
            : ""
        }
      </div>
      <aside class="studio-helper" aria-labelledby="studioHelperTitle">
        <h2 id="studioHelperTitle">${icon("spark")}<span>${esc(t("helperName"))}</span></h2>
        <p class="hint">${esc(t("wHelperIntro"))}</p>
        <div class="helper-actions" role="group" aria-label="${esc(t("helperName"))}">
          ${actions.map((a) => `<button type="button" class="btn helper" data-action="${esc(a.id)}">${icon("spark")}<span>${esc(a.label)}</span></button>`).join("")}
        </div>
        <form class="ask-part" data-ask>
          <label class="sr-only" for="studioQ">${esc(askPlaceholder)}</label>
          <div class="ask-row">
            <input id="studioQ" name="q" autocomplete="off" placeholder="${esc(askPlaceholder)}">
            <button class="btn primary" type="submit">${esc(t("ask"))}</button>
          </div>
        </form>
        <div class="margin-note" data-answer hidden aria-live="polite"></div>
      </aside>
    </div>`;
  return {
    titleInput: root.querySelector("[data-title]"),
    savedEl: root.querySelector("[data-saved]"),
    newBtn: root.querySelector("[data-new]"),
    toolbarEl: root.querySelector("[data-toolbar]"),
    workEl: root.querySelector("[data-work]"),
    exportsEl: root.querySelector("[data-exports]"),
    helperEl: root.querySelector(".studio-helper"),
  };
}

/**
 * Wires the helper panel. Each action has prompt(): a string to send, or
 * { note } to show a short message instead (for example "write something first").
 * context() describes the learner's work for free questions.
 */
function wireHelper(helperEl, tool, ctx, actions, context) {
  const answer = helperEl.querySelector("[data-answer]");
  const form = helperEl.querySelector("[data-ask]");
  const busy = (on) => helperEl.querySelectorAll("button").forEach((b) => (b.disabled = on));

  async function send(prompt) {
    if (prompt && typeof prompt === "object") {
      answer.hidden = false;
      answer.innerHTML = `<p>${ctx.esc(prompt.note)}</p>`;
      return;
    }
    busy(true);
    await ctx.ask(answer, prompt, tool.id);
    busy(false);
  }

  helperEl.querySelectorAll("[data-action]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const action = actions.find((a) => a.id === btn.dataset.action);
      if (action) send(action.prompt());
    }),
  );
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = form.q.value.trim();
    if (!q) return;
    send(`${context()}\n\nThe learner asks: ${q}\nAnswer simply. If the question is about how to do something, give the steps.`);
  });
}

/** Title, "saved" note and the "start a new one" button, shared by all editors. */
function wireFrame(parts, ctx, { onTitle, onNew }) {
  parts.titleInput.addEventListener("input", () => onTitle(parts.titleInput.value));
  ctx.confirmTwice(parts.newBtn, ctx.t("wNew"), onNew);
}

function showSaved(parts, ctx) {
  parts.savedEl.textContent = ctx.t("wSaved");
}

/* --------------------------------- Writing -------------------------------- */

const BLOCK_TAGS = new Set(["P", "DIV", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "BLOCKQUOTE", "LI"]);

function pushRun(runs, text, fmt) {
  if (!text) return;
  const last = runs[runs.length - 1];
  if (last && !!last.b === !!fmt.b && !!last.i === !!fmt.i && !!last.u === !!fmt.u) last.text += text;
  else runs.push({ text, ...(fmt.b ? { b: true } : {}), ...(fmt.i ? { i: true } : {}), ...(fmt.u ? { u: true } : {}) });
}

function inlineRuns(node, fmt, runs) {
  for (const child of node.childNodes) {
    if (child.nodeType === 3) {
      pushRun(runs, child.nodeValue.replace(/ /g, " "), fmt);
    } else if (child.nodeType === 1) {
      const tag = child.tagName;
      if (tag === "BR") {
        pushRun(runs, "\n", fmt);
        continue;
      }
      if (tag === "UL" || tag === "OL") continue; // lists inside lists are left out
      const st = child.style || {};
      inlineRuns(
        child,
        {
          b: fmt.b || tag === "B" || tag === "STRONG" || /^(bold|[6-9]00)$/.test(st.fontWeight || ""),
          i: fmt.i || tag === "I" || tag === "EM" || st.fontStyle === "italic",
          u: fmt.u || tag === "U" || /underline/.test(st.textDecoration || st.textDecorationLine || ""),
        },
        runs,
      );
    }
  }
  return runs;
}

function trimRuns(runs) {
  const last = runs[runs.length - 1];
  if (last) {
    last.text = last.text.replace(/\n+$/, "");
    if (!last.text) runs.pop();
  }
  return runs;
}

function alignOf(el) {
  const a = (el.style && el.style.textAlign) || el.getAttribute("align") || "";
  return a === "center" || a === "right" ? a : "left";
}

/** Reads the editor into plain data: [{ type, align, runs }] and [{ type, items }]. */
function domToBlocks(parent, blocks = []) {
  let loose = null; // text that sits outside any paragraph
  const flush = () => {
    if (loose && trimRuns(loose).length) blocks.push({ type: "p", align: "left", runs: loose });
    loose = null;
  };
  for (const child of parent.childNodes) {
    if (child.nodeType === 1 && BLOCK_TAGS.has(child.tagName)) {
      flush();
      const tag = child.tagName;
      if (tag === "UL" || tag === "OL") {
        const items = [...child.children].filter((li) => li.tagName === "LI").map((li) => trimRuns(inlineRuns(li, {}, [])));
        if (items.length) blocks.push({ type: tag === "UL" ? "ul" : "ol", items });
      } else if ([...child.children].some((c) => BLOCK_TAGS.has(c.tagName))) {
        domToBlocks(child, blocks);
      } else {
        const type = tag === "H1" ? "h1" : /^H[2-6]$/.test(tag) ? "h2" : "p";
        blocks.push({ type, align: alignOf(child), runs: trimRuns(inlineRuns(child, {}, [])) });
      }
    } else if (child.nodeType === 3 || child.nodeType === 1) {
      loose = loose || [];
      if (child.nodeType === 3) pushRun(loose, child.nodeValue.replace(/ /g, " "), {});
      else if (child.tagName === "BR") flush();
      else inlineRuns({ childNodes: [child] }, {}, loose);
    }
  }
  flush();
  return blocks;
}

function runsToHTML(runs, esc) {
  return (
    (runs || [])
      .map((r) => {
        let html = esc(r.text).replace(/\n/g, "<br>");
        if (r.u) html = `<u>${html}</u>`;
        if (r.i) html = `<i>${html}</i>`;
        if (r.b) html = `<b>${html}</b>`;
        return html;
      })
      .join("") || "<br>"
  );
}

function blocksToHTML(blocks, esc) {
  return (blocks || [])
    .map((b) => {
      if (b.type === "ul" || b.type === "ol") return `<${b.type}>${(b.items || []).map((runs) => `<li>${runsToHTML(runs, esc)}</li>`).join("")}</${b.type}>`;
      const tag = b.type === "h1" || b.type === "h2" ? b.type : "p";
      const align = b.align === "center" || b.align === "right" ? ` style="text-align:${b.align}"` : "";
      return `<${tag}${align}>${runsToHTML(b.runs, esc)}</${tag}>`;
    })
    .join("");
}

const runsText = (runs) => (runs || []).map((r) => r.text).join("");

function blocksToText(blocks) {
  return (blocks || [])
    .map((b) => {
      if (b.type === "ul" || b.type === "ol") return (b.items || []).map((runs, i) => `${b.type === "ul" ? "-" : `${i + 1}.`} ${runsText(runs)}`).join("\n");
      const text = runsText(b.runs);
      return b.type === "h1" ? `# ${text}` : b.type === "h2" ? `## ${text}` : text;
    })
    .filter((line) => line.trim())
    .join("\n");
}

function mountWrite(root, tool, ctx) {
  const { t, esc, icon } = ctx;
  const saved = ctx.load("write") || {};
  let title = saved.title || "";

  const tb = (attrs, label, inner) => `<button type="button" class="tool-btn" ${attrs} title="${esc(label)}" aria-label="${esc(label)}">${inner}</button>`;
  const toolbar = `
    <div class="tool-group">
      ${tb('data-cmd="bold" aria-pressed="false"', t("wBold"), "<b>B</b>")}
      ${tb('data-cmd="italic" aria-pressed="false"', t("wItalic"), "<i>I</i>")}
      ${tb('data-cmd="underline" aria-pressed="false"', t("wUnderline"), "<u>U</u>")}
    </div>
    <div class="tool-group">
      <button type="button" class="tool-btn wide" data-block="h1">${esc(t("wHeading"))}</button>
      <button type="button" class="tool-btn wide" data-block="h2">${esc(t("wSubheading"))}</button>
      <button type="button" class="tool-btn wide" data-block="p">${esc(t("wNormal"))}</button>
    </div>
    <div class="tool-group">
      ${tb('data-cmd="insertUnorderedList"', t("wBullets"), icon("bullets"))}
      ${tb('data-cmd="insertOrderedList"', t("wNumbers"), icon("numbers"))}
    </div>
    <div class="tool-group">
      ${tb('data-cmd="justifyLeft"', t("wAlignLeft"), icon("alignLeft"))}
      ${tb('data-cmd="justifyCenter"', t("wAlignCenter"), icon("alignCenter"))}
      ${tb('data-cmd="justifyRight"', t("wAlignRight"), icon("alignRight"))}
    </div>
    <div class="tool-group">
      ${tb('data-cmd="undo"', t("wUndo"), icon("undo"))}
      ${tb('data-cmd="redo"', t("wRedo"), icon("redo"))}
    </div>`;

  const actions = [
    {
      id: "spelling",
      label: t("wCheckSpelling"),
      prompt: () =>
        withText(
          (text) =>
            `${text}\n\nFind up to 5 spelling or grammar mistakes in the learner's document. For each one, give the wrong words, the correction and a very short reason. Do not rewrite the whole text. If you find no mistakes, say so and praise one thing.`,
        ),
    },
    {
      id: "improve",
      label: t("wImprove"),
      prompt: () =>
        withText(
          (text) =>
            `${text}\n\nGive feedback on the learner's document: first one thing that is good, then two things to improve (for example a clearer title, shorter sentences, more detail, the order of ideas). Do not rewrite the text for them.`,
        ),
    },
    {
      id: "ideas",
      label: t("wIdeas"),
      prompt: () =>
        withText(
          (text) => `${text}\n\nSuggest 3 short questions or ideas that would help the learner write the next part. Do not write the sentences for them.`,
        ),
    },
  ];

  const parts = frame(root, tool, ctx, {
    title,
    toolbar,
    actions,
    askPlaceholder: t("wAskWrite"),
    work: `<div class="doc-page" data-editor contenteditable="true" role="textbox" aria-multiline="true" aria-label="${esc(t("tool_write"))}" data-placeholder="${esc(t("wStartWriting"))}" spellcheck="true"></div>
           <p class="hint" data-count></p>`,
  });
  const editor = parts.workEl.querySelector("[data-editor]");
  const countEl = parts.workEl.querySelector("[data-count]");
  editor.innerHTML = blocksToHTML(saved.blocks, esc) || "<p><br></p>";
  try {
    document.execCommand("defaultParagraphSeparator", false, "p");
  } catch (_) {
    /* older browsers */
  }

  const blocks = () => domToBlocks(editor);
  const docContext = () => {
    const text = blocksToText(blocks());
    return `The learner is writing a document in a practice word processor (it works like LibreOffice Writer or Microsoft Word).\nDocument title: "${title || "(none)"}"\nDocument text:\n"""\n${clip(text) || "(empty)"}\n"""`;
  };
  function withText(build) {
    if (!blocksToText(blocks()).trim()) return { note: t("wEmptyWrite") };
    return build(docContext());
  }

  const save = debounce(() => {
    ctx.save("write", { title, blocks: blocks() });
    showSaved(parts, ctx);
  }, 500);

  function updateCount() {
    countEl.textContent = t("wWords", { n: countWords(editor.innerText) });
    editor.classList.toggle("is-empty", !editor.innerText.trim() && !editor.querySelector("li"));
  }
  function updateToolbar() {
    for (const cmd of ["bold", "italic", "underline"]) {
      const btn = parts.toolbarEl.querySelector(`[data-cmd="${cmd}"]`);
      let on = false;
      try {
        on = document.queryCommandState(cmd);
      } catch (_) {
        /* not supported */
      }
      btn.setAttribute("aria-pressed", String(on));
    }
  }

  // Keep the selection in the document while a toolbar button is pressed.
  parts.toolbarEl.addEventListener("mousedown", (e) => {
    if (e.target.closest("button")) e.preventDefault();
  });
  parts.toolbarEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    editor.focus();
    if (btn.dataset.cmd) document.execCommand(btn.dataset.cmd, false, null);
    else if (btn.dataset.block) document.execCommand("formatBlock", false, `<${btn.dataset.block}>`);
    updateToolbar();
    updateCount();
    save();
  });
  editor.addEventListener("input", () => {
    if (!editor.firstChild) editor.innerHTML = "<p><br></p>";
    updateCount();
    save();
  });
  // Pasted text comes in as plain text, so nothing unexpected enters the page.
  editor.addEventListener("paste", (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData("text/plain");
    document.execCommand("insertText", false, text);
  });
  const onSelection = () => {
    if (editor.contains(document.getSelection()?.anchorNode)) updateToolbar();
  };
  document.addEventListener("selectionchange", onSelection);

  wireFrame(parts, ctx, {
    onTitle: (v) => {
      title = v;
      save();
    },
    onNew: () => {
      root._teardown(); // saves and stops listening, before the work is cleared
      ctx.save("write", null);
      mountWrite(root, tool, ctx);
    },
  });
  parts.exportsEl.querySelector('[data-export="odf"]').addEventListener("click", () => {
    download(buildODT(blocks()), fileName(title, "odt", t("tool_write")), ODF_MIME.odt);
  });
  wireHelper(parts.helperEl, tool, ctx, actions, docContext);
  updateCount();

  root._teardown = () => {
    document.removeEventListener("selectionchange", onSelection);
    save.flush();
  };
}

/* ------------------------------- Spreadsheet ------------------------------ */

const SHEET_EXAMPLES = {
  en: {
    A1: "Item", B1: "Price", C1: "Quantity", D1: "Total",
    A2: "Rice", B2: "150", C2: "2", D2: "=B2*C2",
    A3: "Beans", B3: "120", C3: "1", D3: "=B3*C3",
    A4: "Oil", B4: "300", C4: "1", D4: "=B4*C4",
    A5: "Mangoes", B5: "25", C5: "6", D5: "=B5*C5",
    A7: "Total to pay", D7: "=SUM(D2:D5)",
    A8: "Average price", B8: "=AVERAGE(B2:B5)",
  },
  fr: {
    A1: "Article", B1: "Prix", C1: "Quantité", D1: "Total",
    A2: "Riz", B2: "150", C2: "2", D2: "=B2*C2",
    A3: "Pois", B3: "120", C3: "1", D3: "=B3*C3",
    A4: "Huile", B4: "300", C4: "1", D4: "=B4*C4",
    A5: "Mangues", B5: "25", C5: "6", D5: "=B5*C5",
    A7: "Total à payer", D7: "=SOMME(D2:D5)",
    A8: "Prix moyen", B8: "=MOYENNE(B2:B5)",
  },
};

function mountSheet(root, tool, ctx) {
  const { t, esc, icon } = ctx;
  const lang = ctx.lang();
  const saved = ctx.load("sheet") || {};
  let title = saved.title || "";
  let cells = { ...(saved.cells || {}) };
  let selected = "A1";
  let results = evaluateAll(cells);

  const head = `<tr><th class="corner"></th>${Array.from({ length: COLS }, (_, c) => `<th scope="col" data-col="${c}">${colName(c)}</th>`).join("")}</tr>`;
  const body = Array.from(
    { length: ROWS },
    (_, r) =>
      `<tr><th scope="row" data-row="${r}">${r + 1}</th>${Array.from({ length: COLS }, (_, c) => {
        const ref = cellName(c, r);
        return `<td><input data-ref="${ref}" aria-label="${ref}" autocomplete="off" spellcheck="false"></td>`;
      }).join("")}</tr>`,
  ).join("");

  const sheetText = () => {
    const lines = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const ref = cellName(c, r);
        const raw = String(cells[ref] ?? "").trim();
        if (!raw) continue;
        lines.push(raw.startsWith("=") ? `${ref}: ${raw} (shows ${display(results[ref], "en")})` : `${ref}: ${raw}`);
      }
    }
    return lines.slice(0, 70).join("\n");
  };
  const sheetContext = () =>
    `The learner is working in a practice spreadsheet (it works like LibreOffice Calc or Microsoft Excel). Columns are A to ${colName(COLS - 1)}, rows are 1 to ${ROWS}. It has these functions: SUM, AVERAGE, MIN, MAX, COUNT, ROUND (in French LibreOffice: SOMME, MOYENNE, MIN, MAX, NB, ARRONDI).\nSheet title: "${title || "(none)"}"\nFilled cells:\n${clip(sheetText()) || "(the sheet is empty)"}\nSelected cell: ${selected}`;
  const needCells = (build) => (Object.keys(cells).length ? build() : { note: t("sEmpty") });

  const actions = [
    {
      id: "explain",
      label: t("sExplain"),
      prompt: () => {
        const raw = String(cells[selected] ?? "").trim();
        if (!raw) return { note: t("sEmptyCell") };
        const res = results[selected];
        const task =
          res.type === "error"
            ? `Cell ${selected} contains ${raw} and shows the error ${res.value}. Explain in simple words what this error means and give one hint to fix it. Do not give the full corrected formula.`
            : raw.startsWith("=")
              ? `Cell ${selected} contains the formula ${raw} and shows ${display(res, "en")}. Explain step by step, in simple words, what this formula does.`
              : `Cell ${selected} contains "${raw}". Say whether it is text or a number, and what the learner could do with it.`;
        return `${sheetContext()}\n\n${task}`;
      },
    },
    {
      id: "check",
      label: t("sCheck"),
      prompt: () =>
        needCells(
          () =>
            `${sheetContext()}\n\nCheck the learner's sheet. Look for formulas that show errors, formulas that use the wrong cells, numbers typed as text, and missing column titles. List up to 3 things to fix, naming the cell each time. If everything looks right, say so.`,
        ),
    },
    {
      id: "suggest",
      label: t("sSuggest"),
      prompt: () =>
        needCells(
          () =>
            `${sheetContext()}\n\nSuggest 2 useful things the learner could calculate with this data. For each, say which cell to click and which function to use, but let the learner type the formula.`,
        ),
    },
  ];

  const parts = frame(root, tool, ctx, {
    title,
    actions,
    askPlaceholder: t("wAskSheet"),
    work: `
      <div class="formula-bar">
        <span class="cell-name" data-cell-name>A1</span>
        <label class="sr-only" for="formulaInput">${esc(t("sFormulaBar"))}</label>
        <input id="formulaInput" data-formula autocomplete="off" spellcheck="false" placeholder="${esc(t("sFormulaBar"))}">
      </div>
      <div class="sheet-scroll"><table class="grid" data-grid><thead>${head}</thead><tbody>${body}</tbody></table></div>
      <p class="hint">${esc(t("sHint"))}</p>
      <p><button type="button" class="btn ghost small" data-example>${icon("table")}<span>${esc(t("sExample"))}</span></button></p>`,
  });
  const grid = parts.workEl.querySelector("[data-grid]");
  const bar = parts.workEl.querySelector("[data-formula]");
  const nameEl = parts.workEl.querySelector("[data-cell-name]");
  const inputs = new Map([...grid.querySelectorAll("input[data-ref]")].map((el) => [el.dataset.ref, el]));

  const save = debounce(() => {
    ctx.save("sheet", { title, cells });
    showSaved(parts, ctx);
  }, 500);

  function refresh() {
    results = evaluateAll(cells);
    for (const [ref, input] of inputs) {
      const res = results[ref];
      if (input !== document.activeElement) input.value = display(res, lang);
      input.className = `${res.type === "number" ? "num" : ""} ${res.type === "error" ? "err" : ""} ${String(cells[ref] ?? "").trim().startsWith("=") ? "has-formula" : ""}`.trim();
    }
  }
  function select(ref) {
    selected = ref;
    nameEl.textContent = ref;
    if (bar !== document.activeElement) bar.value = cells[ref] ?? "";
    const m = /^([A-Z]+)(\d+)$/.exec(ref);
    grid.querySelectorAll("th.on, td.on").forEach((el) => el.classList.remove("on"));
    grid.querySelector(`th[data-col="${m[1].charCodeAt(0) - 65}"]`)?.classList.add("on");
    grid.querySelector(`th[data-row="${Number(m[2]) - 1}"]`)?.classList.add("on");
    inputs.get(ref)?.parentElement.classList.add("on");
  }
  function setCell(ref, raw) {
    if (String(raw).trim()) cells[ref] = raw;
    else delete cells[ref];
    save();
  }
  function move(ref, dRow) {
    const m = /^([A-Z]+)(\d+)$/.exec(ref);
    const row = Math.min(ROWS, Math.max(1, Number(m[2]) + dRow));
    inputs.get(`${m[1]}${row}`)?.focus();
  }

  grid.addEventListener("focusin", (e) => {
    const input = e.target.closest("input[data-ref]");
    if (!input) return;
    select(input.dataset.ref);
    input.value = cells[input.dataset.ref] ?? "";
    input.dataset.before = input.value;
    input.select();
  });
  grid.addEventListener("input", (e) => {
    const input = e.target.closest("input[data-ref]");
    if (!input) return;
    setCell(input.dataset.ref, input.value);
    bar.value = input.value;
    refresh();
  });
  grid.addEventListener("focusout", () => refresh());
  grid.addEventListener("keydown", (e) => {
    const input = e.target.closest("input[data-ref]");
    if (!input) return;
    if (e.key === "Enter" || e.key === "ArrowDown") {
      e.preventDefault();
      move(input.dataset.ref, 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(input.dataset.ref, -1);
    } else if (e.key === "Escape") {
      input.value = input.dataset.before ?? "";
      setCell(input.dataset.ref, input.value);
      bar.value = input.value;
      refresh();
    }
  });
  bar.addEventListener("input", () => {
    setCell(selected, bar.value);
    refresh();
  });
  bar.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      move(selected, 1);
    }
  });

  parts.workEl.querySelector("[data-example]").addEventListener("click", (e) => {
    const fill = () => {
      cells = { ...(SHEET_EXAMPLES[lang] || SHEET_EXAMPLES.en) };
      if (!title) {
        title = t("sExampleTitle");
        parts.titleInput.value = title;
      }
      save();
      refresh();
      select("D7");
      bar.value = cells.D7;
    };
    // Ask before replacing work that is already there.
    if (!Object.keys(cells).length) fill();
    else if (e.currentTarget.dataset.armed) {
      delete e.currentTarget.dataset.armed;
      e.currentTarget.querySelector("span").textContent = t("sExample");
      fill();
    } else {
      e.currentTarget.dataset.armed = "1";
      e.currentTarget.querySelector("span").textContent = t("sExampleReplace");
    }
  });

  wireFrame(parts, ctx, {
    onTitle: (v) => {
      title = v;
      save();
    },
    onNew: () => {
      root._teardown(); // saves and stops listening, before the work is cleared
      ctx.save("sheet", null);
      mountSheet(root, tool, ctx);
    },
  });

  // Rows and columns up to the last filled cell.
  function usedRows() {
    let lastRow = -1;
    let lastCol = -1;
    for (const ref of Object.keys(cells)) {
      const m = /^([A-Z])(\d+)$/.exec(ref);
      if (!m) continue;
      lastRow = Math.max(lastRow, Number(m[2]) - 1);
      lastCol = Math.max(lastCol, m[1].charCodeAt(0) - 65);
    }
    return Array.from({ length: lastRow + 1 }, (_, r) =>
      Array.from({ length: lastCol + 1 }, (_, c) => {
        const ref = cellName(c, r);
        const raw = String(cells[ref] ?? "").trim();
        const res = results[ref];
        if (!raw || !res) return null;
        return { type: res.type, value: res.value, text: String(res.value), formula: raw.startsWith("=") ? toOpenFormula(raw) : null };
      }),
    );
  }
  parts.exportsEl.insertAdjacentHTML("beforeend", `<button type="button" class="btn ghost small" data-export="csv">${icon("download")}<span>${esc(t("wSaveCsv"))}</span></button>`);
  parts.exportsEl.querySelector('[data-export="odf"]').addEventListener("click", () => {
    results = evaluateAll(cells);
    download(buildODS(usedRows(), t("sSheetName")), fileName(title, "ods", t("tool_sheet")), ODF_MIME.ods);
  });
  parts.exportsEl.querySelector('[data-export="csv"]').addEventListener("click", () => {
    results = evaluateAll(cells);
    // The first three bytes tell Excel the file is UTF-8, so accents show correctly.
    download(`﻿${toCSV(cells, results)}`, fileName(title, "csv", t("tool_sheet")), "text/csv;charset=utf-8");
  });

  wireHelper(parts.helperEl, tool, ctx, actions, sheetContext);
  refresh();
  select(selected);
  root._teardown = () => save.flush();
}

/* ---------------------------------- Slides -------------------------------- */

const slideLines = (slide) =>
  String(slide.body || "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

function mountSlides(root, tool, ctx) {
  const { t, esc, icon } = ctx;
  const saved = ctx.load("slides") || {};
  let title = saved.title || "";
  const slides = Array.isArray(saved.slides) && saved.slides.length ? saved.slides.map((s) => ({ title: String(s.title || ""), body: String(s.body || "") })) : [{ title: "", body: "" }];
  let current = 0;
  let show = null;

  const deckText = () => slides.map((s, i) => `Slide ${i + 1}: ${s.title || "(no title)"}\n${slideLines(s).map((l) => `- ${l}`).join("\n")}`).join("\n\n");
  const deckContext = () =>
    `The learner is making a presentation in a practice slide editor (it works like LibreOffice Impress or Microsoft PowerPoint). Each slide has a title and a few short lines.\nPresentation title: "${title || "(none)"}"\nThe learner is on slide ${current + 1} of ${slides.length}.\nSlides:\n${clip(deckText())}`;
  const hasText = () => slides.some((s) => s.title.trim() || s.body.trim());

  const actions = [
    {
      id: "slide",
      label: t("pCheckSlide"),
      prompt: () => {
        const s = slides[current];
        if (!s.title.trim() && !s.body.trim()) return { note: t("pEmpty") };
        return `${deckContext()}\n\nGive feedback on slide ${current + 1} only. Does it have a clear title? Is there one idea? Are there too many words (a good slide has under 30 words)? Check the spelling. Give at most 3 short tips. Do not rewrite the slide.`;
      },
    },
    {
      id: "deck",
      label: t("pCheckAll"),
      prompt: () =>
        hasText()
          ? `${deckContext()}\n\nGive feedback on the whole presentation: Is there a title slide at the start and an ending slide? Are the slides in a clear order? Is something missing? Give at most 3 short tips. Do not rewrite the slides.`
          : { note: t("pEmpty") },
    },
    {
      id: "outline",
      label: t("pOutline"),
      prompt: () => {
        const topic = title.trim() || slides[0].title.trim();
        if (!topic) return { note: t("pNeedTopic") };
        return `The learner wants to make a short presentation about "${topic}".\nSuggest 4 or 5 slide titles in a good order, as a numbered list, with one short hint for each about what to say. The learner will write the slides.`;
      },
    },
  ];

  const parts = frame(root, tool, ctx, {
    title,
    actions,
    askPlaceholder: t("wAskSlides"),
    toolbar: `
      <div class="tool-group">
        <button type="button" class="tool-btn wide" data-do="add">${icon("plus")}<span>${esc(t("pAdd"))}</span></button>
        <button type="button" class="tool-btn" data-do="up" title="${esc(t("pUp"))}" aria-label="${esc(t("pUp"))}">${icon("up")}</button>
        <button type="button" class="tool-btn" data-do="down" title="${esc(t("pDown"))}" aria-label="${esc(t("pDown"))}">${icon("down")}</button>
        <button type="button" class="tool-btn wide" data-do="delete">${icon("trash")}<span>${esc(t("pDelete"))}</span></button>
      </div>
      <div class="tool-group push">
        <button type="button" class="btn primary small" data-do="present">${icon("play")}<span>${esc(t("pPresent"))}</span></button>
      </div>`,
    work: `<div class="deck"><ol class="slide-list" data-list></ol><div class="slide-stage" data-stage></div></div>`,
  });
  const listEl = parts.workEl.querySelector("[data-list]");
  const stageEl = parts.workEl.querySelector("[data-stage]");

  const save = debounce(() => {
    ctx.save("slides", { title, slides });
    showSaved(parts, ctx);
  }, 500);

  function drawList() {
    listEl.innerHTML = slides
      .map(
        (s, i) =>
          `<li><button type="button" class="slide-thumb ${i === current ? "on" : ""}" data-go="${i}" ${i === current ? 'aria-current="true"' : ""}><span class="thumb-num">${i + 1}</span><span class="thumb-title">${esc(
            s.title.trim() || t("pSlideN", { n: i + 1 }),
          )}</span></button></li>`,
      )
      .join("");
  }
  function drawWords() {
    const s = slides[current];
    const n = countWords(`${s.title} ${s.body}`);
    const el = stageEl.querySelector("[data-words]");
    el.textContent = t(n > 30 ? "pWordsMany" : "pWords", { n });
    el.classList.toggle("warn", n > 30);
  }
  function drawStage() {
    const s = slides[current];
    stageEl.innerHTML = `
      <div class="slide ${current === 0 ? "first" : ""}">
        <label class="sr-only" for="slideTitle">${esc(t("pTitlePh"))}</label>
        <input id="slideTitle" class="slide-title" data-s-title maxlength="80" autocomplete="off" placeholder="${esc(t(current === 0 ? "pTitlePhFirst" : "pTitlePh"))}" value="${esc(s.title)}">
        <label class="sr-only" for="slideBody">${esc(t("pBodyPh"))}</label>
        <textarea id="slideBody" class="slide-body" data-s-body rows="6" placeholder="${esc(t(current === 0 ? "pBodyPhFirst" : "pBodyPh"))}">${esc(s.body)}</textarea>
      </div>
      <p class="hint" data-words></p>`;
    stageEl.querySelector("[data-s-title]").addEventListener("input", (e) => {
      slides[current].title = e.target.value;
      drawList();
      drawWords();
      save();
    });
    stageEl.querySelector("[data-s-body]").addEventListener("input", (e) => {
      slides[current].body = e.target.value;
      drawWords();
      save();
    });
    drawWords();
  }
  function go(i, focus = false) {
    current = Math.min(slides.length - 1, Math.max(0, i));
    drawList();
    drawStage();
    if (focus) stageEl.querySelector("[data-s-title]").focus();
  }

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-go]");
    if (btn) go(Number(btn.dataset.go));
  });

  /* The show: one slide fills the screen. Arrow keys, Space or a click move on. */
  function present() {
    let at = current;
    const overlay = document.createElement("div");
    overlay.className = "show";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", t("pPresent"));
    overlay.tabIndex = -1;
    const draw = () => {
      const s = slides[at];
      const lines = slideLines(s);
      const first = at === 0 && lines.length <= 1;
      overlay.innerHTML = `
        <div class="show-slide ${first ? "first" : ""}">
          <h2>${esc(s.title)}</h2>
          ${first ? lines.map((l) => `<p>${esc(l)}</p>`).join("") : lines.length ? `<ul>${lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
        </div>
        <p class="show-foot"><span>${esc(t("pExit"))}</span><span>${at + 1} / ${slides.length}</span></p>`;
    };
    const close = () => {
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("fullscreenchange", onFull);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      overlay.remove();
      show = null;
      go(at);
      parts.toolbarEl.querySelector('[data-do="present"]').focus();
    };
    const step = (d) => {
      const next = at + d;
      if (next >= slides.length) return close();
      at = Math.max(0, next);
      draw();
    };
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) step(1);
      else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) step(-1);
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
    let wasFull = false;
    const onFull = () => {
      if (document.fullscreenElement) wasFull = true;
      else if (wasFull) close(); // Esc in full screen leaves the show
    };
    overlay.addEventListener("click", () => step(1));
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("fullscreenchange", onFull);
    document.body.appendChild(overlay);
    draw();
    overlay.focus();
    if (overlay.requestFullscreen) overlay.requestFullscreen().catch(() => {});
    show = { close };
  }

  ctx.confirmTwice(parts.toolbarEl.querySelector('[data-do="delete"]'), t("pDelete"), () => {
    if (slides.length === 1) slides[0] = { title: "", body: "" };
    else slides.splice(current, 1);
    save();
    go(current, true);
  });
  parts.toolbarEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-do]");
    if (!btn) return;
    const what = btn.dataset.do;
    if (what === "add") {
      slides.splice(current + 1, 0, { title: "", body: "" });
      save();
      go(current + 1, true);
    } else if (what === "up" || what === "down") {
      const to = current + (what === "up" ? -1 : 1);
      if (to < 0 || to >= slides.length) return;
      [slides[current], slides[to]] = [slides[to], slides[current]];
      save();
      go(to);
    } else if (what === "present") {
      present();
    }
  });

  wireFrame(parts, ctx, {
    onTitle: (v) => {
      title = v;
      save();
    },
    onNew: () => {
      root._teardown(); // saves and stops listening, before the work is cleared
      ctx.save("slides", null);
      mountSlides(root, tool, ctx);
    },
  });
  parts.exportsEl.querySelector('[data-export="odf"]').addEventListener("click", () => {
    download(buildODP(slides.map((s) => ({ title: s.title, lines: slideLines(s) }))), fileName(title, "odp", t("tool_slides")), ODF_MIME.odp);
  });
  wireHelper(parts.helperEl, tool, ctx, actions, deckContext);
  go(0);

  root._teardown = () => {
    if (show) show.close();
    save.flush();
  };
}

/* ----------------------------------- Code --------------------------------- */

const STARTERS = {
  en: '# A square. Change the numbers and press Run.\nlet size = 80\ncolor blue\nrepeat 4 [\n  forward size\n  right 90\n]\nsay "I drew a square"\n',
  fr: '# Un carré. Change les nombres et appuie sur Exécuter.\nsoit taille = 80\ncouleur bleu\nrépète 4 [\n  avance taille\n  droite 90\n]\ndis "J\'ai dessiné un carré"\n',
};

// What the helper needs to know about this small language.
const CODE_REFERENCE = `The learner is writing a program in the Code workshop, in a small drawing language. A pen starts in the middle of the page, pointing up, and draws as it moves. This is NOT Python, JavaScript or Logo: use only these commands (English or French words both work):
- forward N / avance N: move forward N steps and draw a line
- back N / recule N: move back N steps
- right N / droite N, left N / gauche N: turn N degrees
- penup / lève: stop drawing; pendown / baisse: draw again
- color NAME / couleur NOM: red blue green yellow orange purple black pink (rouge bleu vert jaune orange violet noir rose)
- repeat N [ commands ] / répète N [ commandes ]: a loop
- let name = value / soit nom = valeur: a variable; then use the name instead of a number, with + - * /
- if a > b [ commands ] else [ commands ] / si a > b [ commandes ] sinon [ commandes ]: a condition (< > = != <= >=)
- say "text" / dis "texte": write a message; say name writes a value
- a line that starts with # is a note for people
The page is 400 steps wide and 400 steps tall.`;

function mountCode(root, tool, ctx) {
  const { t, esc, icon } = ctx;
  const lang = ctx.lang();
  const saved = ctx.load("code") || {};
  let title = saved.title || "";
  let source = typeof saved.source === "string" ? saved.source : STARTERS[lang] || STARTERS.en;
  let last = null; // result of the last run
  let timer = 0; // drawing animation

  const errorText = (err) =>
    t("cLine", { line: err.line, message: t(`cErr_${err.code}`, { word: err.word ?? "", name: err.name ?? "", after: err.after ?? "", max: err.max ?? "" }) });
  const numbered = () =>
    source
      .split("\n")
      .map((line, i) => `${i + 1}: ${line}`)
      .join("\n");
  const codeContext = () => `${CODE_REFERENCE}\n\nThe learner's program, with line numbers:\n"""\n${clip(numbered())}\n"""`;
  const needCode = (build) => (source.trim() ? build() : { note: t("cEmpty") });

  const actions = [
    {
      id: "explain",
      label: t("cExplain"),
      prompt: () => needCode(() => `${codeContext()}\n\nExplain in simple words what this program does, going through it in order. Say what picture it draws. Keep it short.`),
    },
    {
      id: "fix",
      label: t("cFix"),
      prompt: () =>
        needCode(() => {
          const result = run(source);
          if (!result.error) return { note: t("cNoError") };
          return `${codeContext()}\n\nWhen it runs, the program stops with this error: "${errorText(result.error)}"\nExplain in simple words what the error means and where to look. Give one hint. Do not write the corrected program: the learner will fix it.`;
        }),
    },
    {
      id: "challenge",
      label: t("cChallenge"),
      prompt: () =>
        `${CODE_REFERENCE}\n\n${source.trim() ? `The learner's program so far:\n"""\n${clip(source, 1200)}\n"""\n\n` : ""}Give the learner one small, fun drawing challenge that goes one step beyond their program and uses only the commands above (for example a triangle, stairs, a star, a house or a row of squares). Describe the picture and give one hint. Do not write the program.`,
    },
  ];

  const commands = t("cCommandList");
  const parts = frame(root, tool, ctx, {
    title,
    actions,
    askPlaceholder: t("wAskCode"),
    toolbar: `
      <div class="tool-group">
        <button type="button" class="btn primary small" data-do="run">${icon("play")}<span>${esc(t("cRun"))}</span></button>
      </div>
      <div class="tool-group push">
        <button type="button" class="tool-btn wide" data-do="starter">${icon("refresh")}<span>${esc(t("cStarter"))}</span></button>
      </div>`,
    work: `
      <div class="code-layout">
        <div class="code-box">
          <pre class="code-gutter" data-gutter aria-hidden="true"></pre>
          <label class="sr-only" for="codeSource">${esc(t("cProgram"))}</label>
          <textarea id="codeSource" class="code-source" data-source spellcheck="false" autocomplete="off" autocapitalize="off" wrap="off"></textarea>
        </div>
        <div class="code-result">
          <canvas class="code-canvas" data-canvas width="400" height="400" role="img" aria-label="${esc(t("cDrawing"))}"></canvas>
          <div class="code-status" data-status aria-live="polite"></div>
        </div>
      </div>
      <details class="code-help">
        <summary>${esc(t("cCommands"))}</summary>
        <dl class="code-commands">${commands.map(([code, meaning]) => `<div><dt><code>${esc(code)}</code></dt><dd>${esc(meaning)}</dd></div>`).join("")}</dl>
      </details>
      <p class="hint">${esc(t("cRealLanguages"))}</p>`,
  });
  const area = parts.workEl.querySelector("[data-source]");
  const gutter = parts.workEl.querySelector("[data-gutter]");
  const canvas = parts.workEl.querySelector("[data-canvas]");
  const statusEl = parts.workEl.querySelector("[data-status]");
  area.value = source;

  const save = debounce(() => {
    ctx.save("code", { title, source });
    showSaved(parts, ctx);
  }, 500);

  function drawGutter(errorLine = 0) {
    const count = source.split("\n").length;
    gutter.innerHTML = Array.from({ length: count }, (_, i) => `<span class="${i + 1 === errorLine ? "err" : ""}">${i + 1}</span>`).join("\n");
    gutter.scrollTop = area.scrollTop;
  }

  /* Drawing. The page is 400 by 400 steps, with (0, 0) in the middle. */
  const SIZE = 400;
  function paint(result, upTo) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== SIZE * ratio) {
      canvas.width = SIZE * ratio;
      canvas.height = SIZE * ratio;
    }
    const g = canvas.getContext("2d");
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, SIZE, SIZE);
    g.strokeStyle = "#e6ebf8";
    g.lineWidth = 1;
    for (let p = 0; p <= SIZE; p += 50) {
      g.beginPath();
      g.moveTo(p + 0.5, 0);
      g.lineTo(p + 0.5, SIZE);
      g.moveTo(0, p + 0.5);
      g.lineTo(SIZE, p + 0.5);
      g.stroke();
    }
    const px = (x) => SIZE / 2 + x;
    const py = (y) => SIZE / 2 - y;
    g.lineWidth = 3;
    g.lineCap = "round";
    let pen = { x: 0, y: 0, heading: 0, color: COLORS.black };
    const whole = Math.floor(upTo);
    for (let i = 0; i < result.segments.length && i <= whole; i++) {
      const s = result.segments[i];
      const part = i < whole ? 1 : upTo - whole;
      if (part <= 0) break;
      const x = s.x1 + (s.x2 - s.x1) * part;
      const y = s.y1 + (s.y2 - s.y1) * part;
      if (s.pen) {
        g.strokeStyle = s.color;
        g.beginPath();
        g.moveTo(px(s.x1), py(s.y1));
        g.lineTo(px(x), py(y));
        g.stroke();
      }
      pen = { x, y, color: s.color, heading: s.heading };
    }
    if (upTo >= result.segments.length) pen = { x: result.turtle.x, y: result.turtle.y, heading: result.turtle.heading, color: result.turtle.color };
    // The pen: a small triangle that points where it is heading.
    g.save();
    g.translate(px(pen.x), py(pen.y));
    g.rotate((pen.heading * Math.PI) / 180);
    g.fillStyle = "#f5b700";
    g.strokeStyle = "#1d2a5b";
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(0, -11);
    g.lineTo(8, 9);
    g.lineTo(0, 5);
    g.lineTo(-8, 9);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();
  }

  function showStatus(result) {
    const said = result.output.length ? `<div class="code-output"><p class="code-output-title">${esc(t("cOutput"))}</p>${result.output.map((line) => `<p>${esc(line)}</p>`).join("")}</div>` : "";
    statusEl.innerHTML = result.error
      ? `${said}<p class="ai-error">${esc(errorText(result.error))}</p><p class="hint">${esc(t("cErrorTip"))}</p>`
      : `${said}<p class="code-ok">${icon("check")}<span>${esc(t("cDone", { n: result.segments.filter((s) => s.pen).length }))}</span></p>`;
  }

  function execute(animate = true) {
    clearTimeout(timer);
    const result = run(source);
    last = result;
    drawGutter(result.error ? result.error.line : 0);
    const total = result.segments.length;
    const still = !animate || !total || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      paint(result, total);
      showStatus(result);
      return;
    }
    statusEl.innerHTML = "";
    const duration = Math.min(2500, total * 180);
    const started = performance.now();
    // A timer, not requestAnimationFrame, so the drawing also finishes when the tab is in the background.
    const tick = () => {
      const progress = Math.min(1, (performance.now() - started) / duration);
      paint(result, progress * total);
      if (progress < 1) timer = setTimeout(tick, 16);
      else showStatus(result);
    };
    tick();
  }

  area.addEventListener("input", () => {
    source = area.value;
    drawGutter();
    save();
  });
  area.addEventListener("scroll", () => {
    gutter.scrollTop = area.scrollTop;
  });
  area.addEventListener("keydown", (e) => {
    // Tab types two spaces, so lines inside [ ] can be moved in. Ctrl+Enter runs.
    if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      document.execCommand("insertText", false, "  ");
    } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      execute();
    }
  });
  parts.toolbarEl.querySelector('[data-do="run"]').addEventListener("click", () => execute());
  ctx.confirmTwice(parts.toolbarEl.querySelector('[data-do="starter"]'), t("cStarter"), () => {
    source = STARTERS[lang] || STARTERS.en;
    area.value = source;
    save();
    execute();
  });

  wireFrame(parts, ctx, {
    onTitle: (v) => {
      title = v;
      save();
    },
    onNew: () => {
      root._teardown(); // saves and stops listening, before the work is cleared
      ctx.save("code", { title: "", source: "" });
      mountCode(root, tool, ctx);
    },
  });
  wireHelper(parts.helperEl, tool, ctx, actions, () => `${codeContext()}${last && last.error ? `\n\nThe last run stopped with this error: "${errorText(last.error)}"` : ""}`);
  drawGutter();
  execute(false);

  root._teardown = () => {
    clearTimeout(timer);
    save.flush();
  };
}

/* ---------------------------------- mount --------------------------------- */

const MOUNTS = { write: mountWrite, sheet: mountSheet, slides: mountSlides, code: mountCode };

/** Draws an editor into `root`. Returns a function to call when leaving the page. */
export function mountStudio(root, toolId, ctx) {
  const tool = getTool(toolId);
  if (!tool) return null;
  MOUNTS[tool.id](root, tool, ctx);
  return () => {
    if (root._teardown) root._teardown();
    root._teardown = null;
  };
}
