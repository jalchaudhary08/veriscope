import "server-only";
import { inflateSync, inflateRawSync } from "node:zlib";

const MAX_INPUT_BYTES = 20 * 1024 * 1024;
const MAX_STREAM_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_DECOMPRESSED_BYTES = 32 * 1024 * 1024;
const MAX_EXTRACTED_TEXT_CHARS = 500_000;

function unescapePdf(value: string) {
  return value
    .replace(/\\([nrtbf()\\])/g, (_, char: string) => ({
      n: "\n", r: "\r", t: "\t", b: "\b", f: "\f",
      "(": "(", ")": ")", "\\": "\\",
    }[char] ?? char))
    .replace(/\\([0-7]{1,3})/g, (_, octal: string) =>
      String.fromCharCode(parseInt(octal, 8)));
}

function decodeStream(dictionary: string, body: string): string | null {
  if (!/\/FlateDecode/.test(dictionary)) return body;
  const compressed = Buffer.from(body, "latin1");
  try {
    return inflateSync(compressed, { maxOutputLength: MAX_STREAM_BYTES }).toString("latin1");
  } catch {
    try {
      return inflateRawSync(compressed, { maxOutputLength: MAX_STREAM_BYTES }).toString("latin1");
    } catch {
      return null;
    }
  }
}

export async function extractPdf(buffer: Buffer): Promise<{ text: string; pages: number }> {
  if (!Buffer.isBuffer(buffer) || buffer.length < 8 || buffer.length > MAX_INPUT_BYTES) {
    throw new Error("PDF is empty or exceeds the 20 MB processing limit.");
  }
  if (buffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
    throw new Error("The uploaded file does not have a valid PDF signature.");
  }

  const raw = buffer.toString("latin1");
  const streams: string[] = [];
  let totalDecodedBytes = 0;
  const streamPattern = /<<(.*?)>>\s*stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match: RegExpExecArray | null;

  while ((match = streamPattern.exec(raw)) !== null) {
    const decoded = decodeStream(match[1], match[2]);
    if (decoded === null) continue;
    const size = Buffer.byteLength(decoded, "latin1");
    if (totalDecodedBytes + size > MAX_TOTAL_DECOMPRESSED_BYTES) break;
    totalDecodedBytes += size;
    streams.push(decoded);
  }

  const source = streams.length ? streams.join("\n") : raw;
  const textOperators = /\(((?:\\.|[^\\)])*)\)\s*Tj|\[((?:.|\n)*?)\]\s*TJ/g;
  const pieces: string[] = [];
  let extractedLength = 0;

  while ((match = textOperators.exec(source)) !== null) {
    const values = match[1] !== undefined
      ? [unescapePdf(match[1])]
      : (match[2].match(/\(((?:\\.|[^\\)])*)\)/g) ?? [])
          .map((item) => unescapePdf(item.slice(1, -1)));

    for (const value of values) {
      const remaining = MAX_EXTRACTED_TEXT_CHARS - extractedLength;
      if (remaining <= 0) break;
      const part = value.slice(0, remaining);
      pieces.push(part);
      extractedLength += part.length;
    }
    if (extractedLength >= MAX_EXTRACTED_TEXT_CHARS) break;
  }

  let text = pieces.join(" ")
    .replace(/[^\x20-\x7E\n\r\t₹€£]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (text.length < 30) {
    text = [...source.matchAll(/\(((?:\\.|[^\\)]){3,})\)/g)]
      .map((item) => unescapePdf(item[1]))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, MAX_EXTRACTED_TEXT_CHARS);
  }

  const pages = (raw.match(/\/Type\s*\/Page\b/g) ?? []).length;
  if (text.length < 30) {
    throw new Error("No readable embedded PDF text detected. Scanned PDFs require OCR, which is not enabled yet.");
  }

  return { text: text.slice(0, MAX_EXTRACTED_TEXT_CHARS), pages: pages || 1 };
}
