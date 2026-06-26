import fs from "fs";
import path from "path";
import sharp from "sharp";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const src = path.join(
  process.env.USERPROFILE ?? "",
  ".cursor",
  "projects",
  "c-Users-subha-final-portfolio-20206-swaraj",
  "assets",
  "c__Users_subha_AppData_Roaming_Cursor_User_workspaceStorage_52f6120955603e17dbf5879a900aca0f_images_file_00000000d93871faadbef8abf80b99ce-c94a25d4-6a05-4ae3-9624-2a4282c5971c.png"
);

if (!fs.existsSync(src)) {
  console.error("Source image not found:", src);
  process.exit(1);
}

const out = path.join(root, "public", "profile.png");
const meta = await sharp(src).metadata();
const { width = 0, height = 0 } = meta;
const size = Math.min(width, height);
const left = Math.floor((width - size) / 2);
const top = Math.max(0, Math.floor((height - size) * 0.12));

await sharp(src)
  .extract({ left, top, width: size, height: size })
  .resize(288, 288, { fit: "cover", position: "attention" })
  .png({ quality: 90 })
  .toFile(out);

console.log(`Created ${out} (${width}x${height} -> 288x288)`);
