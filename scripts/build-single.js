#!/usr/bin/env node
/* Bundles the app into one self-contained HTML file (handy for phones or for sharing).
 *   node scripts/build-single.js [out.html] [--fragment]
 * --fragment omits <!doctype>/<html>/<head>/<body> for hosts that add their own page skeleton.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const args = process.argv.slice(2);
const fragment = args.includes("--fragment");
const out = args.find((a) => !a.startsWith("--")) || path.join(root, "dist", "ct-genai-practice.html");

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "css", "style.css"), "utf8");
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
const js = scripts.map((src) => `<script>\n${fs.readFileSync(path.join(root, src), "utf8").replace(/<\/script/gi, "<\\/script")}\n</script>`).join("\n");
const body = html.split("<body>")[1].split("<script")[0].trim();
const title = (html.match(/<title>([^<]*)<\/title>/) || [, "CT-GenAI Practice"])[1];

const page = fragment
  ? `<title>${title}</title>\n<style>\n${css}\n</style>\n${body}\n${js}\n`
  : `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${title}</title>\n<style>\n${css}\n</style>\n</head>\n<body>\n${body}\n${js}\n</body>\n</html>\n`;

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, page);
console.log(`Wrote ${out} (${Math.round(page.length / 1024)} KB)`);
