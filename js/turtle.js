// A tiny drawing language for the Code workshop. A pen (the "turtle") moves on
// the page and draws. English and French words both work:
//
//   forward 50 / avance 50      back 50 / recule 50
//   right 90 / droite 90        left 90 / gauche 90
//   penup, pendown / lève, baisse
//   color red / couleur rouge
//   repeat 4 [ ... ] / répète 4 [ ... ]
//   let size = 50 / soit taille = 50
//   if size > 40 [ ... ] else [ ... ] / si taille > 40 [ ... ] sinon [ ... ]
//   say "Hello" / dis "Bonjour"
//   # a note for people
//
// run(source) never throws: it returns { segments, output, turtle, error }.
// error is { line, code, ...details } so the app can explain it in any language.

const KEYWORDS = {
  forward: "forward", fd: "forward", avance: "forward",
  back: "back", bk: "back", recule: "back",
  right: "right", rt: "right", droite: "right",
  left: "left", lt: "left", gauche: "left",
  penup: "penup", leve: "penup",
  pendown: "pendown", baisse: "pendown",
  color: "color", colour: "color", couleur: "color",
  repeat: "repeat", repete: "repeat",
  let: "let", soit: "let",
  if: "if", si: "if",
  else: "else", sinon: "else",
  say: "say", dis: "say",
};

export const COLORS = {
  red: "#d93a2b", rouge: "#d93a2b",
  blue: "#2f5bd3", bleu: "#2f5bd3",
  green: "#23834f", vert: "#23834f",
  yellow: "#e0a800", jaune: "#e0a800",
  orange: "#e8741a",
  purple: "#7b3fc4", violet: "#7b3fc4",
  black: "#1d2a5b", noir: "#1d2a5b",
  pink: "#e0559b", rose: "#e0559b",
};

const MAX_STEPS = 20000;
const MAX_REPEAT = 1000;

class TurtleError extends Error {
  constructor(code, line, details = {}) {
    super(code);
    this.info = { code, line, ...details };
  }
}

/** Lower case, without accents: "Répète" and "repete" are the same word. */
export function plain(word) {
  return String(word).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function tokenize(src) {
  const tokens = [];
  let line = 1;
  let i = 0;
  const n = src.length;
  while (i < n) {
    const ch = src[i];
    if (ch === "\n") {
      line += 1;
      i += 1;
    } else if (/\s/.test(ch)) {
      i += 1;
    } else if (ch === "#") {
      while (i < n && src[i] !== "\n") i += 1;
    } else if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(src[i + 1] || ""))) {
      let j = i;
      while (j < n && /[0-9.]/.test(src[j])) j += 1;
      tokens.push({ type: "num", value: Number(src.slice(i, j)), text: src.slice(i, j), line });
      i = j;
    } else if (/\p{L}|_/u.test(ch)) {
      let j = i;
      while (j < n && /[\p{L}\p{N}_]/u.test(src[j])) j += 1;
      const text = src.slice(i, j);
      tokens.push({ type: "word", value: plain(text), text, line });
      i = j;
    } else if (ch === '"' || ch === "“" || ch === "«") {
      const close = ch === '"' ? '"' : ch === "“" ? "”" : "»";
      let j = i + 1;
      while (j < n && src[j] !== close && src[j] !== "\n") j += 1;
      if (src[j] !== close) throw new TurtleError("unclosedString", line);
      tokens.push({ type: "str", value: src.slice(i + 1, j).trim(), line });
      i = j + 1;
    } else if ("<>!=".includes(ch) && src[i + 1] === "=") {
      tokens.push({ type: "op", value: ch + "=", line });
      i += 2;
    } else if ("+-*/()<>=[]".includes(ch)) {
      tokens.push({ type: "[]".includes(ch) ? ch : "op", value: ch, line });
      i += 1;
    } else {
      throw new TurtleError("unknownWord", line, { word: ch });
    }
  }
  return tokens;
}

function parse(tokens) {
  let pos = 0;
  const peek = () => tokens[pos];
  const lastLine = () => (tokens[Math.max(0, Math.min(pos, tokens.length) - 1)] || { line: 1 }).line;
  const isOp = (v) => peek() && peek().type === "op" && peek().value === v;
  const keywordOf = (tok) => (tok && tok.type === "word" ? KEYWORDS[tok.value] : null);

  function primary(after) {
    const tok = peek();
    if (!tok || tok.type === "[" || tok.type === "]" || tok.type === "str") throw new TurtleError("needNumber", lastLine(), { after });
    if (tok.type === "num") {
      pos += 1;
      return { k: "num", v: tok.value };
    }
    if (tok.type === "word") {
      if (keywordOf(tok)) throw new TurtleError("needNumber", lastLine(), { after });
      pos += 1;
      return { k: "var", name: tok.value, text: tok.text, line: tok.line };
    }
    if (tok.value === "(") {
      pos += 1;
      const e = comparison(after);
      if (!isOp(")")) throw new TurtleError("needParen", lastLine());
      pos += 1;
      return e;
    }
    if (tok.value === "-") {
      pos += 1;
      return { k: "neg", a: primary(after) };
    }
    throw new TurtleError("needNumber", lastLine(), { after });
  }
  function term(after) {
    let a = primary(after);
    while (isOp("*") || isOp("/")) {
      const op = tokens[pos++];
      a = { k: "bin", op: op.value, a, b: primary(op.value), line: op.line };
    }
    return a;
  }
  function sum(after) {
    let a = term(after);
    while (isOp("+") || isOp("-")) {
      const op = tokens[pos++].value;
      a = { k: "bin", op, a, b: term(op) };
    }
    return a;
  }
  function comparison(after) {
    const a = sum(after);
    const tok = peek();
    if (tok && tok.type === "op" && ["<", ">", "=", "!=", "<=", ">="].includes(tok.value)) {
      pos += 1;
      return { k: "bin", op: tok.value, a, b: sum(tok.value) };
    }
    return a;
  }

  function block(after) {
    const open = peek();
    if (!open || open.type !== "[") throw new TurtleError("needBracket", lastLine(), { after });
    pos += 1;
    const body = [];
    while (peek() && peek().type !== "]") body.push(statement());
    if (!peek()) throw new TurtleError("unclosedBracket", open.line);
    pos += 1;
    return body;
  }

  function statement() {
    const tok = tokens[pos];
    if (tok.type === "]") throw new TurtleError("extraBracket", tok.line);
    const kw = keywordOf(tok);
    if (!kw || kw === "else") throw new TurtleError("unknownWord", tok.line, { word: tok.text ?? String(tok.value) });
    pos += 1;
    const line = tok.line;
    if (["forward", "back", "right", "left"].includes(kw)) return { s: kw, e: sum(tok.text), line };
    if (kw === "penup" || kw === "pendown") return { s: kw, line };
    if (kw === "color") {
      const c = peek();
      if (!c || (c.type !== "word" && c.type !== "str")) throw new TurtleError("needColor", line);
      pos += 1;
      const name = plain(c.value);
      if (!COLORS[name]) throw new TurtleError("unknownColor", c.line, { name: c.text ?? c.value });
      return { s: "color", name, line };
    }
    if (kw === "repeat") {
      const e = sum(tok.text);
      return { s: "repeat", e, body: block(tok.text), line };
    }
    if (kw === "let") {
      const name = peek();
      if (!name || name.type !== "word" || keywordOf(name)) throw new TurtleError("needName", line);
      pos += 1;
      if (!isOp("=")) throw new TurtleError("needEquals", line, { name: name.text });
      pos += 1;
      return { s: "let", name: name.value, e: sum("="), line };
    }
    if (kw === "if") {
      const e = comparison(tok.text);
      const body = block(tok.text);
      let other = null;
      if (keywordOf(peek()) === "else") {
        const elseTok = tokens[pos++];
        other = block(elseTok.text);
      }
      return { s: "if", e, body, other, line };
    }
    // say
    const next = peek();
    if (next && next.type === "str") {
      pos += 1;
      return { s: "say", text: next.value, line };
    }
    return { s: "say", e: sum(tok.text), line };
  }

  const program = [];
  while (pos < tokens.length) program.push(statement());
  return program;
}

export function run(source) {
  const segments = [];
  const output = [];
  const turtle = { x: 0, y: 0, heading: 0, pen: true, color: COLORS.black };
  const vars = new Map();
  let steps = 0;

  function value(e, line) {
    if (e.k === "num") return e.v;
    if (e.k === "var") {
      if (!vars.has(e.name)) throw new TurtleError("unknownVar", e.line || line, { name: e.text });
      return vars.get(e.name);
    }
    if (e.k === "neg") return -value(e.a, line);
    const a = value(e.a, line);
    const b = value(e.b, line);
    switch (e.op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/":
        if (b === 0) throw new TurtleError("divZero", e.line || line);
        return a / b;
      case "<": return a < b ? 1 : 0;
      case ">": return a > b ? 1 : 0;
      case "<=": return a <= b ? 1 : 0;
      case ">=": return a >= b ? 1 : 0;
      case "=": return a === b ? 1 : 0;
      default: return a !== b ? 1 : 0;
    }
  }

  function move(distance) {
    const rad = (turtle.heading * Math.PI) / 180;
    const x = turtle.x + Math.sin(rad) * distance;
    const y = turtle.y + Math.cos(rad) * distance;
    segments.push({ x1: turtle.x, y1: turtle.y, x2: x, y2: y, color: turtle.color, pen: turtle.pen, heading: turtle.heading });
    turtle.x = x;
    turtle.y = y;
  }

  function exec(list) {
    for (const st of list) {
      steps += 1;
      if (steps > MAX_STEPS) throw new TurtleError("tooLong", st.line);
      switch (st.s) {
        case "forward": move(value(st.e, st.line)); break;
        case "back": move(-value(st.e, st.line)); break;
        case "right": turtle.heading = (turtle.heading + value(st.e, st.line)) % 360; break;
        case "left": turtle.heading = (turtle.heading - value(st.e, st.line)) % 360; break;
        case "penup": turtle.pen = false; break;
        case "pendown": turtle.pen = true; break;
        case "color": turtle.color = COLORS[st.name]; break;
        case "let": vars.set(st.name, value(st.e, st.line)); break;
        case "say":
          output.push(st.text != null ? st.text : String(Math.round(value(st.e, st.line) * 1000) / 1000));
          if (output.length > 200) throw new TurtleError("tooLong", st.line);
          break;
        case "repeat": {
          const times = Math.floor(value(st.e, st.line));
          if (times > MAX_REPEAT) throw new TurtleError("tooManyRepeats", st.line, { max: MAX_REPEAT });
          for (let i = 0; i < times; i++) exec(st.body);
          break;
        }
        case "if":
          if (value(st.e, st.line)) exec(st.body);
          else if (st.other) exec(st.other);
          break;
        default:
      }
    }
  }

  let error = null;
  try {
    exec(parse(tokenize(String(source || ""))));
  } catch (err) {
    if (!(err instanceof TurtleError)) throw err;
    error = err.info;
  }
  return { segments, output, turtle: { ...turtle }, error };
}
