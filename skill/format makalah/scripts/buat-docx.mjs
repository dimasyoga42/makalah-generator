import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import {
  AlignmentType, Document, Footer, HeadingLevel, ImageRun, LevelFormat,
  NumberFormat, Packer, PageNumber, Paragraph, TableOfContents, TextRun,
} from "docx";

const FONT = "Times New Roman";
const BLANK = "..............................";
const cm = (value) => Math.round(value * 566.929);
const BODY_SPACING = { line: 360, lineRule: "auto", before: 0, after: 0 };
const TITLE_SPACING = { line: 240, lineRule: "auto", before: 0, after: 240 };
const PAGE = {
  size: { width: 11906, height: 16838 },
  margin: { left: cm(4), top: cm(4), right: cm(3), bottom: cm(3) },
};

const requireText = (value, field) => {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Kolom "${field}" wajib berupa teks.`);
  }
  const cleaned = value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/\s+/g, " ")
    .replace(/ ([,.;:!?])/g, "$1")
    .trim();
  if (/\[PERLU (DATA|RUJUKAN)/i.test(cleaned)) {
    throw new Error(`Kolom "${field}" masih memuat penanda data atau rujukan yang belum dilengkapi.`);
  }
  if (cleaned.includes("**")) {
    throw new Error(`Kolom "${field}" tidak boleh memakai huruf tebal.`);
  }
  return cleaned;
};

const requireList = (value, field) => {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`Kolom "${field}" wajib berupa daftar yang tidak kosong.`);
  }
  return value;
};

const toRuns = (text) =>
  text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((part) =>
      /^\*[^*]+\*$/.test(part)
        ? new TextRun({ text: part.slice(1, -1), italics: true })
        : new TextRun(part),
    );

const body = (text, options = {}) =>
  new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: BODY_SPACING,
    indent: { firstLine: cm(1.25) },
    children: toRuns(text),
    ...options,
  });

const centered = (text, { size = 24, bold = false, after = 240 } = {}) =>
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { ...TITLE_SPACING, after },
    children: [new TextRun({ text, size, bold })],
  });

const heading = (text, level, options = {}) =>
  new Paragraph({ heading: level, children: toRuns(text), ...options });

const CHAPTERS = [
  { nomor: "I", judul: "PENDAHULUAN", subbab: ["Latar Belakang", "Rumusan Masalah", "Tujuan Penulisan"] },
  { nomor: "II", judul: "PEMBAHASAN" },
  { nomor: "III", judul: "PENUTUP", subbab: ["Kesimpulan", "Saran"] },
];

const validateStructure = (data) => {
  const chapters = requireList(data?.bab, "bab");
  if (chapters.length !== CHAPTERS.length) {
    throw new Error("Makalah harus terdiri atas BAB I, BAB II, dan BAB III.");
  }
  CHAPTERS.forEach((rule, index) => {
    const chapter = chapters[index];
    if (chapter?.nomor !== rule.nomor || String(chapter?.judul ?? "").toUpperCase() !== rule.judul) {
      throw new Error(`Bab ke-${index + 1} harus BAB ${rule.nomor} ${rule.judul}.`);
    }
    const titles = requireList(chapter?.subbab, "bab.subbab").map((section) => section?.judul);
    if (rule.subbab && titles.join("|") !== rule.subbab.join("|")) {
      throw new Error(`Subbab BAB ${rule.nomor} harus berurutan: ${rule.subbab.join(", ")}.`);
    }
  });
};

const validateCitations = (data) => {
  const bodyText = data.bab
    .flatMap((chapter) => chapter.subbab)
    .flatMap((section) => requireList(section?.isi, "subbab.isi"))
    .flatMap((item) => (typeof item === "string" ? [item] : (item?.poin ?? [])))
    .join(" ");
  const problems = requireList(data?.daftar_pustaka, "daftar_pustaka").flatMap((value) => {
    const entry = requireText(value, "daftar_pustaka");
    const author = entry.split(",")[0].replaceAll("*", "");
    const year = entry.match(/\(((?:19|20)\d{2})[a-z]?\b/)?.[1];
    if (!year) return [`Tahun tidak ditemukan: ${entry}`];
    if (!/https?:\/\/\S+/.test(entry)) return [`Tautan atau DOI tidak ditemukan: ${entry}`];
    if (!bodyText.includes(author) || !bodyText.includes(year)) {
      return [`Tidak dikutip dalam isi: ${author} (${year})`];
    }
    return [];
  });
  if (problems.length > 0) {
    throw new Error(`Daftar pustaka belum rapi.\n${problems.join("\n")}`);
  }
};

const buildCover = async (data, baseDirectory) => {
  const cover = data?.sampul ?? {};
  const field = (key) => String(cover[key] ?? "").trim() || BLANK;
  const logoPath = resolve(baseDirectory, requireText(data?.logo, "logo"));
  const logo = await readFile(logoPath);
  const isPng = logo.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (!isPng) {
    throw new Error("Logo harus berupa berkas PNG.");
  }
  const width = 180;
  const height = Math.round((logo.readUInt32BE(20) / logo.readUInt32BE(16)) * width);

  return [
    centered("MAKALAH", { size: 28, bold: true }),
    centered(requireText(data?.judul, "judul").toUpperCase(), { size: 28, bold: true, after: 480 }),
    centered(`Mata Kuliah: ${field("mata_kuliah")}`),
    centered(`Dosen Pengampu: ${field("dosen")}`, { after: 480 }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 480 },
      children: [new ImageRun({ type: "png", data: logo, transformation: { width, height } })],
    }),
    centered("Disusun oleh:"),
    centered(field("nama")),
    centered(`NPM: ${field("npm")}`, { after: 1440 }),
    centered(`PROGRAM STUDI ${field("program_studi").toUpperCase()}`, { size: 28, bold: true, after: 0 }),
    centered(`FAKULTAS ${field("fakultas").toUpperCase()}`, { size: 28, bold: true, after: 0 }),
    centered(field("universitas").toUpperCase(), { size: 28, bold: true, after: 0 }),
    centered(field("tahun"), { size: 28, bold: true, after: 0 }),
  ];
};

const buildFrontMatter = (data) => [
  heading("KATA PENGANTAR", HeadingLevel.HEADING_1),
  ...requireList(data?.kata_pengantar, "kata_pengantar").map((text) =>
    body(requireText(text, "kata_pengantar")),
  ),
  new Paragraph({
    pageBreakBefore: true,
    alignment: AlignmentType.CENTER,
    spacing: TITLE_SPACING,
    children: [new TextRun({ text: "DAFTAR ISI", size: 28, bold: true })],
  }),
  new TableOfContents("Daftar Isi", { hyperlink: true, headingStyleRange: "1-2" }),
];

let listInstance = 0;

const buildContent = (item) => {
  if (typeof item === "string") {
    return [body(requireText(item, "isi"))];
  }
  listInstance += 1;
  return requireList(item?.poin, "isi.poin").map((point) =>
    body(requireText(point, "isi.poin"), {
      indent: undefined,
      numbering: { reference: "poin", level: 0, instance: listInstance },
    }),
  );
};

const buildChapters = (data) =>
  requireList(data?.bab, "bab").flatMap((chapter, chapterIndex) => [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      pageBreakBefore: chapterIndex > 0,
      children: [
        new TextRun(`BAB ${requireText(chapter?.nomor, "bab.nomor")}`),
        new TextRun({ text: requireText(chapter?.judul, "bab.judul").toUpperCase(), break: 1 }),
      ],
    }),
    ...requireList(chapter?.subbab, "bab.subbab").flatMap((section, sectionIndex) => [
      heading(
        `${chapterIndex + 1}.${sectionIndex + 1} ${requireText(section?.judul, "subbab.judul")}`,
        HeadingLevel.HEADING_2,
      ),
      ...requireList(section?.isi, "subbab.isi").flatMap(buildContent),
    ]),
  ]);

const buildBibliography = (data) => [
  heading("DAFTAR PUSTAKA", HeadingLevel.HEADING_1, { pageBreakBefore: true }),
  ...requireList(data?.daftar_pustaka, "daftar_pustaka")
    .map((entry) => requireText(entry, "daftar_pustaka"))
    .sort((first, second) => first.localeCompare(second, "id"))
    .map((entry) =>
      body(entry, {
        alignment: AlignmentType.LEFT,
        indent: { left: cm(1.25), hanging: cm(1.25) },
      }),
    ),
];

const pageFooter = () => ({
  default: new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ children: [PageNumber.CURRENT] })],
      }),
    ],
  }),
});

const headingStyle = (size, alignment, outlineLevel) => ({
  run: { font: FONT, size, bold: true, color: "000000" },
  paragraph: { alignment, spacing: TITLE_SPACING, keepNext: true, outlineLevel },
});

const buildDocument = async (data, baseDirectory) =>
  new Document({
    features: { updateFields: true },
    styles: {
      default: {
        document: { run: { font: FONT, size: 24 }, paragraph: { widowControl: true } },
        heading1: headingStyle(28, AlignmentType.CENTER, 0),
        heading2: headingStyle(28, AlignmentType.LEFT, 1),
      },
    },
    numbering: {
      config: [
        {
          reference: "poin",
          levels: [
            {
              level: 0,
              format: LevelFormat.DECIMAL,
              text: "%1.",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: cm(1.25), hanging: cm(0.63) } } },
            },
          ],
        },
      ],
    },
    sections: [
      { properties: { page: PAGE }, children: await buildCover(data, baseDirectory) },
      {
        properties: {
          page: { ...PAGE, pageNumbers: { start: 1, formatType: NumberFormat.LOWER_ROMAN } },
        },
        footers: pageFooter(),
        children: buildFrontMatter(data),
      },
      {
        properties: {
          page: { ...PAGE, pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } },
        },
        footers: pageFooter(),
        children: [...buildChapters(data), ...buildBibliography(data)],
      },
    ],
  });

const main = async () => {
  try {
    const [inputPath, outputPath] = process.argv.slice(2);
    if (!inputPath?.endsWith(".json") || !outputPath?.endsWith(".docx")) {
      throw new Error("Penggunaan: node buat-docx.mjs <makalah.json> <makalah.docx>");
    }
    const data = JSON.parse(await readFile(resolve(inputPath), "utf8"));
    validateStructure(data);
    validateCitations(data);
    const document = await buildDocument(data, dirname(resolve(inputPath)));
    await writeFile(resolve(outputPath), await Packer.toBuffer(document));
    console.log(`Berkas dibuat: ${outputPath}`);
  } catch (error) {
    console.error(`Gagal membuat makalah: ${error.message}`);
    process.exitCode = 1;
  }
};

await main();
