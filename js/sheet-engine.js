// The spreadsheet brain for the Spreadsheet workshop.
//
// Cells are kept as { A1: "raw text typed by the learner" }. A cell that starts
// with "=" is a formula. Formulas understand + - * / ^, brackets, cell names
// (B2), ranges (B2:B6) and a few functions, under their English names (as in
// Excel) or their French LibreOffice names:
//   SUM/SOMME  AVERAGE/MOYENNE  MIN  MAX  COUNT/NB  ROUND/ARRONDI
// Arguments may be separated by "," or ";".

const FUNCTIONS = {
  SUM: "SUM", SOMME: "SUM",
  AVERAGE: "AVERAGE", MOYENNE: "AVERAGE",
  MIN: "MIN",
  MAX: "MAX",
  COUNT: "COUNT", NB: "COUNT",
  ROUND: "ROUND", ARRONDI: "ROUND",
};

export const COLS = 8;
export const ROWS = 20;

export function colName(index) {
  return String.fromCharCode(65 + index);
}

export function cellName(col, row) {
  return `${colName(col)}${row + 1}`;
}

function parseRef(ref) {
  const m = /^([A-Z]+)([0-9]+)$/.exec(ref);
  if (!m) return null;
  let col = 0;
  for (const ch of m[1]) col = col * 26 + (ch.charCodeAt(0) - 64);
  return { col: col - 1, row: Number(m[2]) - 1 };
}

/** A typed value: "12", "3,5" and "3.5" are numbers; anything else is text. */
export function parsePlain(raw) {
  const text = String(raw ?? "").trim();
  if (!text) return { type: "empty", value: "" };
  if (/^-?\d+([.,]\d+)?$/.test(text)) return { type: "number", value: Number(text.replace(",", ".")) };
  return { type: "text", value: text };
}

class FormulaError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

export function tokenizeFormula(src) {
  const tokens = [];
  let i = 0;
  const s = String(src);
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i += 1;
    } else if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(s[i + 1] || ""))) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j += 1;
      tokens.push({ type: "num", value: Number(s.slice(i, j)), text: s.slice(i, j) });
      i = j;
    } else if (/[A-Za-z]/.test(ch)) {
      let j = i;
      while (j < s.length && /[A-Za-z0-9_]/.test(s[j])) j += 1;
      const word = s.slice(i, j).toUpperCase();
      tokens.push(parseRef(word) ? { type: "ref", value: word } : { type: "name", value: word });
      i = j;
    } else if ("+-*/^(),;:".includes(ch)) {
      tokens.push({ type: ch === ";" ? "," : ch, value: ch });
      i += 1;
    } else {
      throw new FormulaError("#ERR!");
    }
  }
  return tokens;
}

/**
 * Works out every cell. Returns { A1: { type, value, display } } where type is
 * "number" | "text" | "error" | "empty".
 */
export function evaluateAll(cells, { cols = COLS, rows = ROWS } = {}) {
  const done = new Map();
  const visiting = new Set();

  function cell(ref) {
    const pos = parseRef(ref);
    if (!pos || pos.col >= cols || pos.row >= rows) throw new FormulaError("#REF!");
    if (done.has(ref)) return done.get(ref);
    if (visiting.has(ref)) throw new FormulaError("#CYCLE!");
    const raw = String(cells[ref] ?? "").trim();
    let result;
    if (raw.startsWith("=")) {
      visiting.add(ref);
      try {
        result = { type: "number", value: formula(raw.slice(1)) };
      } catch (err) {
        if (!(err instanceof FormulaError)) throw err;
        result = { type: "error", value: err.code };
      }
      visiting.delete(ref);
    } else {
      result = parsePlain(raw);
    }
    done.set(ref, result);
    return result;
  }

  function numberOf(ref) {
    const c = cell(ref);
    if (c.type === "error") throw new FormulaError(c.value);
    if (c.type === "empty") return 0;
    if (c.type === "text") throw new FormulaError("#VALUE!");
    return c.value;
  }

  function rangeValues(a, b) {
    const p = parseRef(a);
    const q = parseRef(b);
    const out = [];
    for (let r = Math.min(p.row, q.row); r <= Math.max(p.row, q.row); r++) {
      for (let c = Math.min(p.col, q.col); c <= Math.max(p.col, q.col); c++) {
        const v = cell(cellName(c, r));
        if (v.type === "error") throw new FormulaError(v.value);
        if (v.type === "number") out.push(v.value); // text and empty cells are skipped, as in Calc and Excel
      }
    }
    return out;
  }

  function formula(src) {
    const tokens = tokenizeFormula(src);
    let pos = 0;
    const peek = () => tokens[pos];
    const take = (type) => {
      if (!peek() || peek().type !== type) throw new FormulaError("#ERR!");
      return tokens[pos++];
    };

    function args() {
      // Each argument is a list of numbers: a range gives many, anything else gives one.
      const list = [];
      take("(");
      if (peek() && peek().type !== ")") {
        do {
          if (peek() && peek().type === "ref" && tokens[pos + 1] && tokens[pos + 1].type === ":") {
            const a = take("ref").value;
            take(":");
            list.push(rangeValues(a, take("ref").value));
          } else {
            list.push([expr()]);
          }
        } while (peek() && peek().type === "," && pos++ >= 0);
      }
      take(")");
      return list;
    }

    function primary() {
      const tok = peek();
      if (!tok) throw new FormulaError("#ERR!");
      if (tok.type === "num") return tokens[pos++].value;
      if (tok.type === "ref") return numberOf(tokens[pos++].value);
      if (tok.type === "name") {
        pos += 1;
        const fn = FUNCTIONS[tok.value];
        if (!fn) throw new FormulaError("#NAME?");
        const list = args();
        const all = list.flat();
        if (fn === "SUM") return all.reduce((a, b) => a + b, 0);
        if (fn === "COUNT") return all.length;
        if (fn === "ROUND") {
          if (!list.length) throw new FormulaError("#ERR!");
          const digits = list[1] ? list[1][0] : 0;
          const f = 10 ** digits;
          return Math.round(list[0][0] * f) / f;
        }
        if (!all.length) {
          if (fn === "AVERAGE") throw new FormulaError("#DIV/0!");
          return 0;
        }
        if (fn === "AVERAGE") return all.reduce((a, b) => a + b, 0) / all.length;
        return fn === "MIN" ? Math.min(...all) : Math.max(...all);
      }
      if (tok.type === "(") {
        pos += 1;
        const v = expr();
        take(")");
        return v;
      }
      if (tok.type === "-") {
        pos += 1;
        return -primary();
      }
      if (tok.type === "+") {
        pos += 1;
        return primary();
      }
      throw new FormulaError("#ERR!");
    }
    function power() {
      const a = primary();
      if (peek() && peek().type === "^") {
        pos += 1;
        return a ** power();
      }
      return a;
    }
    function term() {
      let a = power();
      while (peek() && (peek().type === "*" || peek().type === "/")) {
        const op = tokens[pos++].type;
        const b = power();
        if (op === "/" && b === 0) throw new FormulaError("#DIV/0!");
        a = op === "*" ? a * b : a / b;
      }
      return a;
    }
    function expr() {
      let a = term();
      while (peek() && (peek().type === "+" || peek().type === "-")) {
        const op = tokens[pos++].type;
        const b = term();
        a = op === "+" ? a + b : a - b;
      }
      return a;
    }

    const v = expr();
    if (pos < tokens.length) throw new FormulaError("#ERR!");
    if (!Number.isFinite(v)) throw new FormulaError("#VALUE!");
    return v;
  }

  const out = {};
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ref = cellName(c, r);
      let res;
      try {
        res = cell(ref);
      } catch (err) {
        if (!(err instanceof FormulaError)) throw err;
        res = { type: "error", value: err.code };
      }
      out[ref] = res;
    }
  }
  return out;
}

/** How a result looks in its cell. */
export function display(result, lang = "en") {
  if (!result || result.type === "empty") return "";
  if (result.type !== "number") return String(result.value);
  const rounded = Math.round(result.value * 1e6) / 1e6;
  return rounded.toLocaleString(lang === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: 4, useGrouping: false });
}

/**
 * Turns a typed formula ("=SOMME(B2:B6)") into the OpenFormula text saved in
 * LibreOffice files ("of:=SUM([.B2:.B6])"). Returns null if it can't be read.
 */
export function toOpenFormula(raw) {
  try {
    const tokens = tokenizeFormula(String(raw).trim().slice(1));
    let out = "of:=";
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok.type === "ref") {
        if (tokens[i + 1] && tokens[i + 1].type === ":" && tokens[i + 2] && tokens[i + 2].type === "ref") {
          out += `[.${tok.value}:.${tokens[i + 2].value}]`;
          i += 2;
        } else out += `[.${tok.value}]`;
      } else if (tok.type === "name") out += FUNCTIONS[tok.value] || tok.value;
      else if (tok.type === "num") out += tok.text;
      else if (tok.type === ",") out += ";";
      else out += tok.value;
    }
    return out;
  } catch (_) {
    return null;
  }
}

/** Comma-separated text, which every spreadsheet app can open. */
export function toCSV(cells, results, { cols = COLS, rows = ROWS } = {}) {
  let lastRow = -1;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (results[cellName(c, r)].type !== "empty") lastRow = r;
  const lines = [];
  for (let r = 0; r <= lastRow; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      const res = results[cellName(c, r)];
      const text = res.type === "empty" ? "" : String(res.value);
      row.push(/[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text);
    }
    lines.push(row.join(",").replace(/,+$/, ""));
  }
  return lines.join("\r\n");
}
