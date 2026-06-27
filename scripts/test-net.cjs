const https = require("https");
const fs = require("fs");
const path = require("path");

const out = path.join(__dirname, "net-test.txt");

https
  .get("https://mindbrain.co.in", { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
    const chunks = [];
    res.on("data", (c) => chunks.push(c));
    res.on("end", () => {
      const body = Buffer.concat(chunks).toString("utf8");
      const imgs = [...body.matchAll(/https?:\/\/[^"'\s>]+\.(?:png|jpg|jpeg|webp|svg)/gi)].map(
        (m) => m[0]
      );
      fs.writeFileSync(
        out,
        `status=${res.statusCode}\nlen=${body.length}\nimgs=${imgs.slice(0, 20).join("\n")}\n`
      );
    });
  })
  .on("error", (e) => fs.writeFileSync(out, `error=${e.message}\n`));
