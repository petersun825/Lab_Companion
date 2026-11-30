// Saves Workshop work as real LibreOffice files: .odt (Writer), .ods (Calc)
// and .odp (Impress). These are OpenDocument files, which Microsoft Word,
// Excel and PowerPoint can open too.
//
// An OpenDocument file is a zip archive with a few XML files inside. The zip
// here is "stored" (not compressed), which keeps this file small and needs no
// library.

const NS =
  'xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" ' +
  'xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0" ' +
  'xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" ' +
  'xmlns:table="urn:oasis:names:tc:opendocument:xmlns:table:1.0" ' +
  'xmlns:draw="urn:oasis:names:tc:opendocument:xmlns:drawing:1.0" ' +
  'xmlns:presentation="urn:oasis:names:tc:opendocument:xmlns:presentation:1.0" ' +
  'xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0" ' +
  'xmlns:svg="urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0" ' +
  'xmlns:of="urn:oasis:names:tc:opendocument:xmlns:of:1.2" ' +
  'office:version="1.2"';

const XML_HEAD = '<?xml version="1.0" encoding="UTF-8"?>\n';

const MIME = {
  odt: "application/vnd.oasis.opendocument.text",
  ods: "application/vnd.oasis.opendocument.spreadsheet",
  odp: "application/vnd.oasis.opendocument.presentation",
};

// Characters XML does not allow are dropped.
const x = (s) =>
  String(s ?? "")
    .replace(/[^\x09\x0A\x0D\x20-퟿-�\u{10000}-\u{10FFFF}]/gu, "")
    .replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ----------------------------------- zip ---------------------------------- */

let crcTable = null;
function crc32(bytes) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/** files: [{ name, text }] in order. Returns the bytes of a stored zip. */
export function zipStore(files) {
  const enc = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;
  for (const file of files) {
    const name = enc.encode(file.name);
    const data = enc.encode(file.text);
    const crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true); // version needed
    local.setUint16(6, 0x0800, true); // names are UTF-8
    local.setUint16(8, 0, true); // stored
    local.setUint16(10, 0, true); // time
    local.setUint16(12, 0x21, true); // date: 1 Jan 1980
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, name.length, true);
    local.setUint16(28, 0, true);
    parts.push(new Uint8Array(local.buffer), name, data);

    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    entry.setUint16(6, 20, true);
    entry.setUint16(8, 0x0800, true);
    entry.setUint16(10, 0, true);
    entry.setUint16(12, 0, true);
    entry.setUint16(14, 0x21, true);
    entry.setUint32(16, crc, true);
    entry.setUint32(20, data.length, true);
    entry.setUint32(24, data.length, true);
    entry.setUint16(28, name.length, true);
    entry.setUint32(42, offset, true);
    central.push(new Uint8Array(entry.buffer), name);
    offset += 30 + name.length + data.length;
  }
  const centralSize = central.reduce((n, p) => n + p.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  const all = [...parts, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of all) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

function pack(kind, content, styles) {
  const manifest =
    `${XML_HEAD}<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">` +
    `<manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="${MIME[kind]}"/>` +
    '<manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/>' +
    '<manifest:file-entry manifest:full-path="styles.xml" manifest:media-type="text/xml"/>' +
    "</manifest:manifest>";
  // The mimetype entry must come first and must not be compressed.
  return zipStore([
    { name: "mimetype", text: MIME[kind] },
    { name: "content.xml", text: content },
    { name: "styles.xml", text: styles },
    { name: "META-INF/manifest.xml", text: manifest },
  ]);
}

/* ------------------------------ shared pieces ----------------------------- */

const TEXT_STYLES = ["b", "i", "u", "bi", "bu", "iu", "biu"]
  .map(
    (key) =>
      `<style:style style:name="T_${key}" style:family="text"><style:text-properties${key.includes("b") ? ' fo:font-weight="bold" style:font-weight-asian="bold" style:font-weight-complex="bold"' : ""}${
        key.includes("i") ? ' fo:font-style="italic" style:font-style-asian="italic" style:font-style-complex="italic"' : ""
      }${key.includes("u") ? ' style:text-underline-style="solid" style:text-underline-width="auto" style:text-underline-color="font-color"' : ""}/></style:style>`,
  )
  .join("");

const LIST_STYLES =
  '<text:list-style style:name="L_bullet"><text:list-level-style-bullet text:level="1" text:bullet-char="•"><style:list-level-properties text:space-before="0.4cm" text:min-label-width="0.6cm"/></text:list-level-style-bullet></text:list-style>' +
  '<text:list-style style:name="L_number"><text:list-level-style-number text:level="1" style:num-format="1" style:num-suffix="."><style:list-level-properties text:space-before="0.4cm" text:min-label-width="0.6cm"/></text:list-level-style-number></text:list-style>';

/** runs: [{ text, b, i, u }] to ODF inline text. */
function runsXML(runs) {
  return (runs || [])
    .map((run) => {
      const text = x(run.text).replace(/ {2,}/g, (m) => ` <text:s text:c="${m.length - 1}"/>`).replace(/\n/g, "<text:line-break/>");
      const key = `${run.b ? "b" : ""}${run.i ? "i" : ""}${run.u ? "u" : ""}`;
      return key ? `<text:span text:style-name="T_${key}">${text}</text:span>` : text;
    })
    .join("");
}

/* --------------------------------- Writer --------------------------------- */

/**
 * blocks: [{ type: "h1" | "h2" | "p", align, runs }, { type: "ul" | "ol", items: [runs] }]
 * align is "left" | "center" | "right".
 */
export function buildODT(blocks) {
  const parents = { p: "Standard", h1: "Heading_20_1", h2: "Heading_20_2" };
  const paraStyles = Object.entries(parents)
    .flatMap(([type, parent]) =>
      ["center", "right"].map(
        (align) =>
          `<style:style style:name="P_${type}_${align}" style:family="paragraph" style:parent-style-name="${parent}"><style:paragraph-properties fo:text-align="${align === "right" ? "end" : "center"}"/></style:style>`,
      ),
    )
    .join("");
  const body = (blocks || [])
    .map((block) => {
      if (block.type === "ul" || block.type === "ol") {
        return `<text:list text:style-name="${block.type === "ul" ? "L_bullet" : "L_number"}">${(block.items || [])
          .map((runs) => `<text:list-item><text:p text:style-name="Standard">${runsXML(runs)}</text:p></text:list-item>`)
          .join("")}</text:list>`;
      }
      const type = parents[block.type] ? block.type : "p";
      const style = block.align === "center" || block.align === "right" ? `P_${type}_${block.align}` : parents[type];
      if (type === "p") return `<text:p text:style-name="${style}">${runsXML(block.runs)}</text:p>`;
      return `<text:h text:style-name="${style}" text:outline-level="${type === "h1" ? 1 : 2}">${runsXML(block.runs)}</text:h>`;
    })
    .join("");
  const content =
    `${XML_HEAD}<office:document-content ${NS}><office:automatic-styles>${TEXT_STYLES}${paraStyles}${LIST_STYLES}</office:automatic-styles>` +
    `<office:body><office:text>${body || '<text:p text:style-name="Standard"/>'}</office:text></office:body></office:document-content>`;
  const styles =
    `${XML_HEAD}<office:document-styles ${NS}><office:styles>` +
    '<style:default-style style:family="paragraph"><style:text-properties fo:font-size="12pt" style:font-size-asian="12pt" style:font-size-complex="12pt"/></style:default-style>' +
    '<style:style style:name="Standard" style:family="paragraph" style:class="text"><style:paragraph-properties fo:margin-top="0cm" fo:margin-bottom="0.25cm"/></style:style>' +
    '<style:style style:name="Heading_20_1" style:display-name="Heading 1" style:family="paragraph" style:parent-style-name="Standard" style:next-style-name="Standard" style:default-outline-level="1" style:class="text"><style:paragraph-properties fo:margin-top="0.4cm" fo:margin-bottom="0.25cm" fo:keep-with-next="always"/><style:text-properties fo:font-size="20pt" fo:font-weight="bold" style:font-size-asian="20pt" style:font-weight-asian="bold" style:font-size-complex="20pt" style:font-weight-complex="bold"/></style:style>' +
    '<style:style style:name="Heading_20_2" style:display-name="Heading 2" style:family="paragraph" style:parent-style-name="Standard" style:next-style-name="Standard" style:default-outline-level="2" style:class="text"><style:paragraph-properties fo:margin-top="0.35cm" fo:margin-bottom="0.2cm" fo:keep-with-next="always"/><style:text-properties fo:font-size="15pt" fo:font-weight="bold" style:font-size-asian="15pt" style:font-weight-asian="bold" style:font-size-complex="15pt" style:font-weight-complex="bold"/></style:style>' +
    "</office:styles>" +
    '<office:automatic-styles><style:page-layout style:name="PM1"><style:page-layout-properties fo:page-width="21cm" fo:page-height="29.7cm" style:print-orientation="portrait" fo:margin-top="2cm" fo:margin-bottom="2cm" fo:margin-left="2cm" fo:margin-right="2cm"/></style:page-layout></office:automatic-styles>' +
    '<office:master-styles><style:master-page style:name="Standard" style:page-layout-name="PM1"/></office:master-styles></office:document-styles>';
  return pack("odt", content, styles);
}

/* ---------------------------------- Calc ---------------------------------- */

/**
 * rows: [[cell]], where cell is null or
 * { type: "number" | "text" | "error", value, text, formula } (formula in OpenFormula form, or null).
 */
export function buildODS(rows, sheetName = "Sheet1") {
  const width = Math.max(1, ...rows.map((r) => r.length));
  const body = rows
    .map((row) => {
      const cellsXML = Array.from({ length: width }, (_, i) => {
        const cell = row[i];
        if (!cell || cell.type === "empty") return "<table:table-cell/>";
        const formula = cell.formula ? ` table:formula="${x(cell.formula)}"` : "";
        if (cell.type === "number") {
          return `<table:table-cell${formula} office:value-type="float" office:value="${Number(cell.value)}"><text:p>${x(cell.text ?? cell.value)}</text:p></table:table-cell>`;
        }
        return `<table:table-cell${formula} office:value-type="string"><text:p>${x(cell.text ?? cell.value)}</text:p></table:table-cell>`;
      }).join("");
      return `<table:table-row>${cellsXML}</table:table-row>`;
    })
    .join("");
  const content =
    `${XML_HEAD}<office:document-content ${NS}><office:automatic-styles>` +
    '<style:style style:name="co1" style:family="table-column"><style:table-column-properties style:column-width="3cm"/></style:style>' +
    "</office:automatic-styles>" +
    `<office:body><office:spreadsheet><table:table table:name="${x(sheetName)}"><table:table-column table:style-name="co1" table:number-columns-repeated="${width}"/>${
      body || "<table:table-row><table:table-cell/></table:table-row>"
    }</table:table></office:spreadsheet></office:body></office:document-content>`;
  const styles = `${XML_HEAD}<office:document-styles ${NS}><office:styles/></office:document-styles>`;
  return pack("ods", content, styles);
}

/* --------------------------------- Impress -------------------------------- */

/** slides: [{ title, lines: [string] }] */
export function buildODP(slides) {
  const pages = (slides || [])
    .map((slide, i) => {
      const lines = (slide.lines || []).filter((l) => String(l).trim());
      const first = i === 0 && lines.length <= 1;
      const title = `<draw:frame draw:style-name="gr1" draw:layer="layout" svg:x="2cm" svg:y="${first ? "4.5cm" : "1cm"}" svg:width="24cm" svg:height="3cm"><draw:text-box><text:p text:style-name="${
        first ? "P_title_first" : "P_title"
      }">${x(slide.title)}</text:p></draw:text-box></draw:frame>`;
      const bodyText = first
        ? lines.map((l) => `<text:p text:style-name="P_sub">${x(l)}</text:p>`).join("")
        : `<text:list text:style-name="L_bullet">${lines.map((l) => `<text:list-item><text:p text:style-name="P_body">${x(l)}</text:p></text:list-item>`).join("")}</text:list>`;
      const body = lines.length
        ? `<draw:frame draw:style-name="gr1" draw:layer="layout" svg:x="2cm" svg:y="${first ? "8cm" : "4.5cm"}" svg:width="24cm" svg:height="${first ? "3cm" : "10cm"}"><draw:text-box>${bodyText}</draw:text-box></draw:frame>`
        : "";
      return `<draw:page draw:name="page${i + 1}" draw:master-page-name="Default">${title}${body}</draw:page>`;
    })
    .join("");
  const size = (pt) => `fo:font-size="${pt}pt" style:font-size-asian="${pt}pt" style:font-size-complex="${pt}pt"`;
  const bold = 'fo:font-weight="bold" style:font-weight-asian="bold" style:font-weight-complex="bold"';
  const content =
    `${XML_HEAD}<office:document-content ${NS}><office:automatic-styles>` +
    '<style:style style:name="gr1" style:family="graphic"><style:graphic-properties draw:stroke="none" draw:fill="none" draw:auto-grow-height="true" fo:wrap-option="wrap"/></style:style>' +
    `<style:style style:name="P_title" style:family="paragraph"><style:text-properties ${size(36)} ${bold}/></style:style>` +
    `<style:style style:name="P_title_first" style:family="paragraph"><style:paragraph-properties fo:text-align="center"/><style:text-properties ${size(44)} ${bold}/></style:style>` +
    `<style:style style:name="P_sub" style:family="paragraph"><style:paragraph-properties fo:text-align="center"/><style:text-properties ${size(24)}/></style:style>` +
    `<style:style style:name="P_body" style:family="paragraph"><style:paragraph-properties fo:margin-bottom="0.3cm"/><style:text-properties ${size(26)}/></style:style>` +
    '<text:list-style style:name="L_bullet"><text:list-level-style-bullet text:level="1" text:bullet-char="•"><style:list-level-properties text:space-before="0.3cm" text:min-label-width="1cm"/><style:text-properties fo:font-size="100%"/></text:list-level-style-bullet></text:list-style>' +
    "</office:automatic-styles>" +
    `<office:body><office:presentation>${pages || '<draw:page draw:name="page1" draw:master-page-name="Default"/>'}</office:presentation></office:body></office:document-content>`;
  const styles =
    `${XML_HEAD}<office:document-styles ${NS}><office:styles/>` +
    '<office:automatic-styles><style:page-layout style:name="PM1"><style:page-layout-properties fo:margin-top="0cm" fo:margin-bottom="0cm" fo:margin-left="0cm" fo:margin-right="0cm" fo:page-width="28cm" fo:page-height="15.75cm" style:print-orientation="landscape"/></style:page-layout></office:automatic-styles>' +
    '<office:master-styles><draw:layer-set><draw:layer draw:name="layout"/></draw:layer-set><style:master-page style:name="Default" style:page-layout-name="PM1"/></office:master-styles></office:document-styles>';
  return pack("odp", content, styles);
}

/* -------------------------------- download -------------------------------- */

/** A safe file name from a learner's title. */
export function fileName(title, extension, fallback = "my-work") {
  const base = String(title || "")
    .normalize("NFC")
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);
  return `${base || fallback}.${extension}`;
}

export function download(data, name, type) {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export const ODF_MIME = MIME;
