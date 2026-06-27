const https = require("https");
const http = require("http");
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "logos");
const log = path.join(__dirname, "download-log.txt");
fs.mkdirSync(dir, { recursive: true });

const lines = [];

function get(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith("https") ? https : http;
    lib
      .get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        if (
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location &&
          redirects < 5
        ) {
          const next = new URL(res.headers.location, url).href;
          return resolve(get(next, redirects + 1));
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

async function trySave(name, url) {
  try {
    const r = await get(url);
    lines.push(`${name} ${url} => ${r.status} ${r.type} ${r.body.length}`);
    if (r.status === 200 && r.body.length > 200) {
      const ext = url.includes(".ico")
        ? "ico"
        : url.includes(".svg")
          ? "svg"
          : "png";
      const file = path.join(dir, `${name}.${ext}`);
      fs.writeFileSync(file, r.body);
      lines.push(`saved ${file}`);
      return true;
    }
  } catch (e) {
    lines.push(`${name} error ${e.message}`);
  }
  return false;
}

(async () => {
  const mindbrainUrls = [
    "https://mindbrain.co.in/favicon.ico",
    "https://www.google.com/s2/favicons?domain=mindbrain.co.in&sz=128",
    "https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://mindbrain.co.in&size=128",
  ];

  const cttcUrls = [
    "https://giniskills.com/user/img/institutes/Central_Tool_Room_and_Training_Centre_(CTTC),_Bhubaneswar/Central_Tool_Room_and_Training_Centre_(CTTC),_Bhubaneswar_logo.png",
    "https://www.cttc.mfgelearning.com/assets/images/logo.png",
    "https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://cttc.gov.in&size=128",
  ];

  for (const url of mindbrainUrls) {
    if (await trySave("mindbrain", url)) break;
  }

  for (const url of cttcUrls) {
    if (await trySave("cttc", url)) break;
  }

  fs.writeFileSync(log, lines.join("\n"));
})();
