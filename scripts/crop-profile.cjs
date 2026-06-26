const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const src = path.join(root, "public", "profile-source.png");
const out = path.join(root, "public", "profile.png");
const log = path.join(root, "public", "crop-log.txt");

async function main() {
  const lines = [];
  try {
    if (!fs.existsSync(src)) {
      throw new Error(`Source not found: ${src}`);
    }

    const meta = await sharp(src).metadata();
    const { width = 0, height = 0 } = meta;
    const size = Math.min(width, height);
    const left = Math.floor((width - size) / 2);
    const top = Math.max(0, Math.floor((height - size) * 0.12));

    await sharp(src)
      .extract({ left, top, width: size, height: size })
      .resize(288, 288, { fit: "cover" })
      .png()
      .toFile(out);

    lines.push(`Created ${out} from ${width}x${height}`);
  } catch (err) {
    lines.push(`Error: ${err.message}`);
    lines.push(err.stack || "");
    process.exitCode = 1;
  }

  fs.writeFileSync(log, lines.join("\n"));
}

main();
