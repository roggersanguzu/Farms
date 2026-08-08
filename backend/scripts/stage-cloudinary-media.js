import fs from "node:fs/promises";
import crypto from "node:crypto";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
dotenv.config({ path: "backend/.env" });
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});
const manifest = JSON.parse(
  (await fs.readFile("backend/data/media-manifest.json", "utf8")).replace(/^\uFEFF/, ""),
);
const receiptPath = "backend/data/cloudinary-receipt.json";
let receipt = { assets: [], failures: [] };
try {
  receipt = JSON.parse((await fs.readFile(receiptPath, "utf8")).replace(/^\uFEFF/, ""));
} catch {}
const completed = new Set(receipt.assets.map((x) => x.source.url));
const pending = manifest.assets.filter((x) => !completed.has(x.url));
console.log(`${completed.size} already staged; ${pending.length} remaining.`);
function uploadBuffer(buffer, options) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => (error ? reject(error) : resolve(result)),
    );
    stream.end(buffer);
  });
}
let cursor = 0;
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const workers = Array.from({ length: 1 }, async () => {
  while (cursor < pending.length) {
    const entry = pending[cursor++];
    try {
      let response;
      for (let attempt = 1; attempt <= 4; attempt += 1) {
        await delay(attempt * 1500);
        response = await fetch(entry.url, {
          headers: {
            "User-Agent":
              "YasinFarmsMediaImporter/1.0 (agricultural website; attribution retained)",
          },
        });
        if (response.status !== 429) break;
      }
      if (!response.ok) throw new Error(`Source returned ${response.status}`);
      const buffer = Buffer.from(await response.arrayBuffer());
      const id = crypto
        .createHash("sha1")
        .update(entry.url)
        .digest("hex")
        .slice(0, 20);
      const result = await uploadBuffer(buffer, {
        folder: `yasin-farms/${entry.category.toLowerCase()}`,
        public_id: id,
        resource_type: "image",
        overwrite: false,
        tags: [
          "yasin-farms",
          entry.category.toLowerCase(),
          ...(entry.tags || []),
        ],
      });
      receipt.assets.push({
        ...entry,
        source: {
          url: entry.url,
          provider: entry.provider,
          creator: entry.creator,
          license: entry.license,
          attributionUrl: entry.attributionUrl,
        },
        cloudinary: {
          publicId: result.public_id,
          secureUrl: result.secure_url,
          resourceType: result.resource_type,
          format: result.format,
          width: result.width,
          height: result.height,
          bytes: result.bytes,
          version: result.version,
        },
      });
      console.log(
        `[${receipt.assets.length}/${manifest.assets.length}] ${entry.category}: ${entry.title}`,
      );
    } catch (error) {
      receipt.failures.push({ url: entry.url, message: error.message });
      console.error(`Skipped ${entry.title}: ${error.message}`);
    }
    const temporaryReceipt = `${receiptPath}.tmp`;
    await fs.writeFile(temporaryReceipt, JSON.stringify(receipt, null, 2));
    await fs.rename(temporaryReceipt, receiptPath);
  }
});
await Promise.all(workers);
console.log(
  `Cloudinary staging complete: ${receipt.assets.length} assets; ${receipt.failures.length} failures.`,
);
if (receipt.assets.length < 150) process.exitCode = 1;
