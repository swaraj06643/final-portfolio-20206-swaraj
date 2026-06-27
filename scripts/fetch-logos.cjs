const https = require("https");
const http = require("http");
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "logos");
fs.mkdirSync(dir, { recursive: true });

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
          return resolve(get(res.headers.location, redirects + 1));
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () =>
          resolve({
            status: res.statusCode,
            body: Buffer.concat(chunks),
            type: res.headers["content-type"],
          })
        );
      })
      .on("error", reject);
  });
}

async function download(name, url, outFile) {
  const r = await get(url);
  console.log(name, r.status, r.type, r.body.length);
  if (r.status === 200 && r.body.length > 500) {
    fs.writeFileSync(path.join(dir, outFile), r.body);
    console.log("saved", outFile);
    return true;
  }
  return false;
}

(async () => {
  const mindbrain = await get("https://mindbrain.co.in");
  console.log("mindbrain page", mindbrain.status, mindbrain.body.length);
  if (mindbrain.status === 200) {
    const html = mindbrain.body.toString("utf8");
    const matches = [
      ...html.matchAll(/https?:\/\/[^"'\s>]+\.(?:png|jpg|jpeg|webp|svg)/gi),
    ].map((m) => m[0]);
    const logos = [...new Set(matches)].filter((u) =>
      /logo|mindbrain|isteam|favicon/i.test(u)
    );
    console.log("logo candidates:", logos.slice(0, 15));
    for (const url of logos) {
      const ok = await download("mindbrain-logo", url, "mindbrain.png");
      if (ok) break;
    }
  }

  const cttcUrls = [
    "https://giniskills.com/user/img/institutes/Central_Tool_Room_and_Training_Centre_(CTTC),_Bhubaneswar/Central_Tool_Room_and_Training_Centre_(CTTC),_Bhubaneswar_logo.png",
    "https://www.cttc.mfgelearning.com/assets/img/logo.png",
    "https://www.cttc.mfgelearning.com/images/logo.png",
    "https://cttc.gov.in/images/logo.png",
    "https://cttc.gov.in/img/logo.png",
  ];

  for (const url of cttcUrls) {
    const ok = await download("cttc", url, "cttc.png");
    if (ok) break;
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
