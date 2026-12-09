// Downloads every photo in src/data/images.json into public/images and validates it.
// Options: --force (fetch again), --retries=N (default 2).
import { mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MANIFEST = "src/data/images.json";
const force = process.argv.includes("--force");
const retries = Number(process.argv.find((a) => a.startsWith("--retries="))?.split("=")[1] ?? 2);
// For testing the script against a local server only.
const hostOverride = process.env.IMAGE_HOST_OVERRIDE;

const isImageBytes = (b) =>
  (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) ||
  b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) ||
  (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP");

/** Decodes every pixel, so a truncated file fails here. */
async function inspect(input) {
  const image = sharp(input, { failOn: "truncated" });
  const { width, height } = await image.metadata();
  await image.stats();
  return { width, height };
}

async function fetchImage(url) {
  const target = hostOverride ? url.replace("https://images.pexels.com", hostOverride) : url;
  const res = await fetch(`${target}?auto=compress&cs=tinysrgb&w=1920`, { signal: AbortSignal.timeout(60_000), headers: { "user-agent": "NATURENEST-image-downloader/1.0" } });
  if (res.status !== 200) throw new Error(`HTTP ${res.status}`);
  const type = res.headers.get("content-type") ?? "";
  if (!type.startsWith("image/")) throw new Error(`not an image (content-type ${type || "missing"})`);
  const bytes = Buffer.from(await res.arrayBuffer());
  const declared = Number(res.headers.get("content-length"));
  if (declared && !res.headers.get("content-encoding") && declared !== bytes.length) throw new Error("incomplete download");
  if (bytes.length < 5_000 || bytes.length > 25_000_000) throw new Error(`unexpected size: ${bytes.length} bytes`);
  if (!isImageBytes(bytes)) throw new Error("file content is not JPEG, PNG or WebP");
  const { width } = await inspect(bytes);
  if (width < 600) throw new Error(`too small: ${width}px wide`);
  return bytes;
}

const records = JSON.parse(await readFile(MANIFEST, "utf8"));
let failures = 0;

for (const record of records) {
  const file = path.join("public", record.localPath);
  const temp = `${file}.part`;
  try {
    const existing = await stat(file).catch(() => null);
    if (!existing || force) {
      let bytes;
      for (let attempt = 0; ; attempt++) {
        try {
          bytes = await fetchImage(record.originalUrl);
          break;
        } catch (error) {
          if (attempt >= retries) throw error;
          await new Promise((done) => setTimeout(done, 2000 * (attempt + 1)));
        }
      }
      await mkdir(path.dirname(file), { recursive: true });
      await sharp(bytes).rotate().resize({ width: 1920, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(temp);
      await inspect(temp);
      await rename(temp, file);
    }
    const { width, height } = await inspect(file);
    const { size } = await stat(file);
    Object.assign(record, { downloadStatus: "downloaded", downloadError: "", src: record.localPath, width, height, bytes: size });
    console.log(`ok      ${record.id}  ${width}x${height}  ${Math.round(size / 1024)} KB${existing && !force ? "  (already present)" : ""}`);
  } catch (error) {
    failures++;
    await rm(temp, { force: true });
    const reason = error.cause?.code ?? error.message;
    Object.assign(record, { downloadStatus: "failed", downloadError: String(reason), src: `${record.originalUrl}?auto=compress&cs=tinysrgb&w=1600` });
    console.error(`FAILED  ${record.id}  ${reason}\n        ${record.sourceUrl}`);
  }
}

await writeFile(MANIFEST, `${JSON.stringify(records, null, 2)}\n`);
await import("./image-manifest.mjs");
console.log(`\n${records.length - failures} of ${records.length} downloaded. Look at each photo before publishing.`);
process.exitCode = failures ? 1 : 0;
