const https = require("https");
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "logos");
const log = path.join(__dirname, "mindbrain-download.txt");
const lines = [];

function get(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        if (
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location &&
          redirects < 5
        ) {
          return resolve(get(new URL(res.headers.location, url).href, redirects + 1));
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () =>
          resolve({
            status: res.statusCode,
            body: Buffer.concat(chunks),
            type: res.headers["content-type"] || "",
          })
        );
      })
      .on("error", reject);
  });
}

(async () => {
  const urls = [
    "https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://mindbrain.co.in&size=128",
    "https://www.google.com/s2/favicons?domain=mindbrain.co.in&sz=128",
    "https://mindbrainsphere.com/favicon.ico",
    "https://www.mindbrainsphere.com/favicon.ico",
    "https://img1.wsimg.com/isteam/ip/2ead6bb7-3af3-4748-acf9-dc172281a64b/MindBrain-logo.png/:/rs=w:200,h:200,cg:true,m",
    "https://img1.wsimg.com/isteam/ip/2ead6bb7-3af3-4748-acf9-dc172281a64b/MindBrain%20Logo.png/:/rs=w:200,h:200,cg:true,m",
    "https://img1.wsimg.com/isteam/ip/2ead6bb7-3af3-4748-acf9-dc172281a64b/logo.png/:/rs=w:200,h:200,cg:true,m",
  ];

  for (const url of urls) {
    try {
      const r = await get(url);
      lines.push(`${url}\n  => ${r.status} ${r.type} ${r.body.length}`);
      if (r.status === 200 && r.body.length > 500 && r.type.includes("image")) {
        fs.writeFileSync(path.join(dir, "mindbrain.png"), r.body);
        lines.push("saved mindbrain.png");
        break;
      }
    } catch (e) {
      lines.push(`${url}\n  error ${e.message}`);
    }
  }

  fs.writeFileSync(log, lines.join("\n"));
})();
