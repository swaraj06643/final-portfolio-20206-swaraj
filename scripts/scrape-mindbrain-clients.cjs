const https = require("https");
const fs = require("fs");
const path = require("path");

const out = path.join(__dirname, "mindbrain-html.txt");

https
  .get("https://mindbrain.co.in/clients", { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
    const chunks = [];
    res.on("data", (c) => chunks.push(c));
    res.on("end", () => {
      const html = Buffer.concat(chunks).toString("utf8");
      const imgs = [...html.matchAll(/https:\/\/img1\.wsimg\.com[^"'\s)]+/g)].map((m) => m[0]);
      fs.writeFileSync(out, `status=${res.statusCode}\nlen=${html.length}\n\n${[...new Set(imgs)].join("\n")}\n`);
    });
  })
  .on("error", (e) => fs.writeFileSync(out, e.message));
