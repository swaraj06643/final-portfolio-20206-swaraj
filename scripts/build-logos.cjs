const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const dir = path.join(__dirname, "..", "public", "logos");

async function convert(name) {
  const svgPath = path.join(dir, `${name}.svg`);
  const pngPath = path.join(dir, `${name}.png`);
  await sharp(svgPath).resize(128, 128).png().toFile(pngPath);
  console.log(`created ${pngPath}`);
}

(async () => {
  await convert("mindbrain");
  await convert("cttc");
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
