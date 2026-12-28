// Smoke-проверка собранного DOM (после headless Chrome --dump-dom)
// Использование: node tests/smoke.mjs [путь_к_dom.html]
import fs from "node:fs";

const file = process.argv[2] || "dom.html";
const dom = fs.readFileSync(file, "utf8");

const fail = (msg) => { console.error("✕ " + msg); process.exitCode = 1; };

if (!dom.includes('id="testReport"')) fail("В DOM нет блока самопроверки (#testReport)");
if (dom.includes('<div id="bootError"')) {
  const m = dom.match(/<div id="bootError">([^<]*)<\/div>/);
  fail("Ошибка запуска приложения: " + (m ? m[1] : "bootError"));
} else {
  console.log("✓ Приложение запустилось без bootError");
}

const m = dom.match(/Самопроверка:\s*(\d+)\s*\/\s*(\d+)/);
if (!m) {
  fail("Результат самопроверки не найден");
} else {
  const pass = Number(m[1]), total = Number(m[2]);
  if (pass === total && total >= 30) console.log(`✓ Самопроверка: ${pass}/${total}`);
  else fail(`Самопроверка не пройдена: ${pass}/${total}`);
  const failed = [...dom.matchAll(/<li>✕\s*([^<]*)<\/li>/g)].map(x => x[1].trim());
  if (failed.length) fail("Проваленные проверки: " + failed.join("; "));
}

for (const required of ["manifest.webmanifest", "sw.js", "icon.svg"]) {
  if (!fs.existsSync(new URL("../" + required, import.meta.url))) fail("Нет файла " + required);
}

if (!process.exitCode) console.log("Smoke test passed");
