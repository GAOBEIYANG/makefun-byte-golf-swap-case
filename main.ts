import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const name = readdirSync("/input").find((n) => n.endsWith(".in"))!;
const buf = readFileSync("/input/" + name);
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  const c = b | 32;
  if (c >= 97 && c <= 122) buf[i] = b ^ 32;
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), buf);
