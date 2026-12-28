import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const out = path.join(root, "www");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "assets"), { recursive: true });
for (const file of ["index.html", "manifest.webmanifest", "sw.js"]) {
  fs.copyFileSync(path.join(root, file), path.join(out, file));
}
for (const file of ["app-icon.svg", "splash-screen.svg"]) {
  fs.copyFileSync(path.join(root, "assets", file), path.join(out, "assets", file));
}
fs.mkdirSync(path.join(root, "assets"), { recursive: true });
await sharp(path.join(root, "assets", "app-icon.svg")).resize(1024, 1024).png().toFile(path.join(root, "assets", "icon-only.png"));
await sharp(path.join(root, "assets", "splash-screen.svg")).resize(2732, 2732, { fit: "contain", background: "#090d12" }).png().toFile(path.join(root, "assets", "splash.png"));
fs.copyFileSync(path.join(root, "assets", "app-icon.svg"), path.join(out, "assets", "app-icon.svg"));
fs.copyFileSync(path.join(root, "assets", "splash-screen.svg"), path.join(out, "assets", "splash-screen.svg"));
console.log("Web bundle prepared in ./www and Android artwork generated.");
