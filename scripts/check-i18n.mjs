/**
 * Akademinin bütün dillerde aynı iskeleti taşıdığını denetler: rehberler, bölümler, blok türleri, görüntüler,
 * iç bağlantılar ve tablo ölçüleri; her görüntünün her dilde dosyası olduğunu da. Sözlüklerin eksiksizliğini TypeScript denetler; burada yalnızca {alan} adları karşılaştırılır.
 * Çalıştırma: npm run check:i18n
 */
import { existsSync, statSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

const src = new URL("../src/", import.meta.url);

// Kaynaklar uzantısız ve "@/" kısayoluyla yazılıdır; Node'a dosyanın kendisi gösterilir.
registerHooks({
  resolve(specifier, context, next) {
    const isAlias = specifier.startsWith("@/");
    if (!isAlias && !(specifier.startsWith(".") && context.parentURL?.startsWith(src.href))) return next(specifier, context);

    const base = isAlias ? new URL(specifier.slice(2), src) : new URL(specifier, context.parentURL);
    const isFile = (url) => existsSync(fileURLToPath(url)) && statSync(fileURLToPath(url)).isFile();
    const file = [base.href, `${base.href}.ts`, `${base.href}/index.ts`].find(isFile);
    return next(file ?? specifier, context);
  },
});

const { defaultLocale, localeCodes } = await import(new URL("i18n/config.ts", src).href);
const { messages } = await import(new URL("i18n/messages/index.ts", src).href);
const { getShot } = await import(new URL("content/academy/getShot.ts", src).href);
const { shots } = await import(new URL("content/academy/shots.ts", src).href);
const { getAcademy } = await import(new URL("content/academy/index.ts", src).href);

const problems = [];
const report = (place, message) => problems.push(`${place}: ${message}`);

const textsOf = (value) => (typeof value === "string" ? [value] : Object.values(value ?? {}).flatMap(textsOf));
const matches = (value, pattern) => textsOf(value).flatMap((text) => [...text.matchAll(pattern)].map((match) => match[1]));
const linksIn = (value) => matches(value, /\]\(([^)]+)\)/g).sort().join(", ");
const fieldsIn = (value) => [...new Set(matches(value, /\{(\w+)\}/g))].sort().join(", ");

function describeBlock(block) {
  const [kind] = Object.keys(block);
  if (block.shot) return `shot ${block.shot}`;
  if (block.phones) return `phones ${block.phones.map(({ shot }) => shot).join(", ")}`;
  if (block.table) return `table ${block.table.head.length}×${block.table.rows.map((row) => row.length).join(",")}`;
  return Array.isArray(block[kind]) ? `${kind} ${block[kind].length}` : kind;
}

/** Çeviride değişmemesi gereken her şey, karşılaştırılabilir satırlar halinde. */
function outline(academy) {
  const lines = new Map();
  lines.set("rehber sırası", academy.categories.map(({ id, guides }) => `${id}(${guides.map(({ slug }) => slug)})`).join(" "));
  for (const list of ["setupStages", "routines"]) lines.set(list, academy[list].map(({ slugs }) => slugs.join(",")).join(" | "));
  for (const guide of academy.guides) {
    lines.set(`${guide.slug} künyesi`, [guide.plan, guide.related, guide.when.length, guide.before?.length, linksIn(guide.before)].join(" | "));
    lines.set(`${guide.slug} bölümleri`, guide.sections.map(({ id }) => id).join(", "));
    for (const { id, blocks } of guide.sections) {
      lines.set(`${guide.slug}#${id}`, blocks.map((block) => `${describeBlock(block)} [${linksIn(block)}]`).join("; "));
    }
  }
  return lines;
}

function checkFields(locale, source, target, path = []) {
  for (const [key, value] of Object.entries(source)) {
    const place = [...path, key];
    if (typeof value === "object") checkFields(locale, value, target[key] ?? {}, place);
    else if (fieldsIn(value) !== fieldsIn(target[key])) report(locale, `${place.join(".")} alanları farklı`);
  }
}

const expected = outline(getAcademy(defaultLocale));

for (const locale of localeCodes) {
  const academy = getAcademy(locale);
  for (const text of textsOf(academy.categories)) {
    if ((text.match(/\*\*/g) ?? []).length % 2) report(locale, `kapanmamış ** → ${text.slice(0, 80)}`);
  }
  for (const name of Object.keys(shots[locale])) {
    const { src: file } = getShot(locale, name);
    if (!existsSync(fileURLToPath(new URL(`../public${file}`, src)))) report(locale, `görüntü yok → public${file}`);
  }
  if (locale === defaultLocale) continue;

  const actual = outline(academy);
  for (const [place, value] of expected) {
    if (actual.get(place) !== value) report(locale, `${place}\n    ${defaultLocale}: ${value}\n    ${locale}: ${actual.get(place)}`);
  }
  checkFields(locale, messages[defaultLocale], messages[locale]);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${localeCodes.join(", ")}: ${getAcademy(defaultLocale).guides.length} rehber ve bütün sözlükler birbirini tutuyor.`);
