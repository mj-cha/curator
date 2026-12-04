#!/usr/bin/env node
/* 쿠팡 파트너스 대가성 문구 및 15KB 상한 자동 검증 게이트 (하드닝 v2 · 재발 방지용) */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const REQUIRED_PHRASE =
  "이 게시물은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";
const BANNED_PATTERNS = [
  /받을\s*수\s*있/,
  /받을\s*수도\s*있/,
  /지급\s*받을\s*수/,
  /제공\s*받을\s*수/,
  /발생할\s*수\s*있/,
  /소정의\s*수수료/,
  /시트에서만[^.\n]*대가성/,
  /시트에서만[^.\n]*공개/,
];

const HTML_TARGETS = [
  "index.html",
  "curator.html",
  "gosutem-dev/curator.html",
];

const CSS_TARGETS = [
  "curator-src/styles/curator.css",
  "gosutem-dev/curator-src/styles/curator.css",
];

const APP_JS_TARGETS = [
  "curator-src/lib/app.js",
  "gosutem-dev/curator-src/lib/app.js",
];

const DATA_DIRS = ["curator-src/data", "gosutem-dev/curator-src/data"];
const SIZE_CHECK_DIRS = ["curator-src", "gosutem-dev/curator-src"];
const MAX_BYTES = 15360;

const errors = [];
const checks = [];

function check(label, ok, failReason = "", passInfo = "") {
  const detail = ok ? passInfo : failReason;
  checks.push({ label, ok, detail });
  if (!ok) errors.push(`${label}${failReason ? ` — ${failReason}` : ""}`);
}

function stripHtmlComments(s) {
  return s.replace(/<!--[\s\S]*?-->/g, "");
}

function stripCssComments(s) {
  return s.replace(/\/\*[\s\S]*?\*\//g, "");
}

function stripJsComments(s) {
  return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}

function hexToRgb(hex) {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (h.length !== 6) return null;
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relLuminance([r, g, b]) {
  const f = (v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrastRatio(hex1, hex2) {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  if (!c1 || !c2) return 0;
  const l1 = relLuminance(c1);
  const l2 = relLuminance(c2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function findAllRuleProps(css, selectorRegex, propRegex) {
  const vals = [];
  const blockRe = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = blockRe.exec(css))) {
    const sel = m[1].trim();
    const body = m[2];
    if (selectorRegex.test(sel)) {
      let pm;
      const re = new RegExp(propRegex.source, "gi");
      while ((pm = re.exec(body))) {
        vals.push(pm[1].trim());
      }
    }
  }
  return vals;
}

// 1. HTML 검증 (주석 제거 + .app 첫 직계 배너 내부 텍스트 + 숨김 금지 + 제목 + 금지어 0건)
for (const rel of HTML_TARGETS) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    check(`HTML 존재: ${rel}`, false, "파일 없음");
    continue;
  }
  const cleanHtml = stripHtmlComments(fs.readFileSync(full, "utf8"));
  check(
    `HTML <title> 표기: ${rel}`,
    /<title>[^<]*쿠팡\s*파트너스[^<]*<\/title>/.test(cleanHtml),
    "제목에 쿠팡 파트너스 누락",
    "제목 확인 완료"
  );

  const bannerMatch = cleanHtml.match(
    /<div\s+class="app"\s*>\s*<aside\b([^>]*)>([\s\S]*?)<\/aside>/i
  );
  const attrs = bannerMatch ? bannerMatch[1] : "";
  const inner = bannerMatch ? bannerMatch[2] : "";
  const hasBannerClass = /\bclass="[^"]*\bftc-banner\b[^"]*"/i.test(attrs);
  const isHidden =
    /\bhidden\b/i.test(attrs) ||
    /aria-hidden\s*=\s*"true"/i.test(attrs) ||
    /display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0(?:\D|$)/i.test(
      attrs + inner
    );
  const innerText = inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

  check(
    `HTML .app 첫 직계 요소 배너: ${rel}`,
    Boolean(bannerMatch && hasBannerClass && !isHidden),
    "대가성 배너가 .app 첫 직계 요소가 아니거나 숨김 속성이 포함됨",
    "첫 직계 요소 · 상시 노출"
  );
  check(
    `HTML 배너 내부 공식 문구: ${rel}`,
    innerText.includes(REQUIRED_PHRASE),
    "최상단 배너 내부에 공식 대가성 문구 누락",
    "배너 내부 100% 일치"
  );
  const hitBanned = BANNED_PATTERNS.find((re) => re.test(cleanHtml));
  check(
    `HTML 금지/조건부/모순 문구 0건: ${rel}`,
    !hitBanned,
    hitBanned ? `금지 패턴 탐지: ${hitBanned}` : "",
    "0건"
  );
}

// 2. CSS 검증 (실제 WCAG 명도대비 >= 4.5:1 + 본문/카드 최댓값 초과 폰트 + 숨김 금지)
for (const rel of CSS_TARGETS) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    check(`CSS 존재: ${rel}`, false, "파일 없음");
    continue;
  }
  const css = stripCssComments(fs.readFileSync(full, "utf8"));
  const bodyFonts = findAllRuleProps(
    css,
    /(^|,)\s*body\s*($|,)/,
    /font(?:-size)?\s*:\s*(\d+(?:\.\d+)?)px/
  ).map(Number);
  const hdrPFonts = findAllRuleProps(
    css,
    /\.hdr\s+p\b/,
    /font-size\s*:\s*(\d+(?:\.\d+)?)px/
  ).map(Number);
  const ptipFonts = findAllRuleProps(
    css,
    /\.ptip\b(?!-)/,
    /font-size\s*:\s*(\d+(?:\.\d+)?)px/
  ).map(Number);
  const ftcFonts = findAllRuleProps(
    css,
    /\.ftc-text\b/,
    /font-size\s*:\s*(\d+(?:\.\d+)?)px/
  ).map(Number);
  const obFtcFonts = findAllRuleProps(
    css,
    /\.ob-ftc\b(?!\s+b)/,
    /font-size\s*:\s*(\d+(?:\.\d+)?)px/
  ).map(Number);

  const baseMax = Math.max(
    ...(bodyFonts.length ? [bodyFonts[bodyFonts.length - 1]] : [NaN]),
    ...(hdrPFonts.length ? [hdrPFonts[hdrPFonts.length - 1]] : [0]),
    ...(ptipFonts.length ? [ptipFonts[ptipFonts.length - 1]] : [0])
  );
  const ftcPx = ftcFonts.length ? ftcFonts[ftcFonts.length - 1] : NaN;
  const obFtcPx = obFtcFonts.length ? obFtcFonts[obFtcFonts.length - 1] : NaN;

  check(
    `CSS 본문 초과 폰트(.ftc-text/.ob-ftc): ${rel}`,
    Number.isFinite(baseMax) &&
      Number.isFinite(ftcPx) &&
      Number.isFinite(obFtcPx) &&
      ftcPx > baseMax &&
      obFtcPx > baseMax,
    `baseMax=${baseMax}px, ftc=${ftcPx}px, obFtc=${obFtcPx}px`,
    `baseMax=${baseMax}px < obFtc=${obFtcPx}px < ftc=${ftcPx}px`
  );

  const bannerBgs = findAllRuleProps(
    css,
    /\.ftc-banner\b/,
    /background(?:-color)?\s*:\s*(#[0-9A-Fa-f]{3,6})/
  );
  const appBgs = findAllRuleProps(
    css,
    /(^|,)\s*\.app\s*($|,)/,
    /background(?:-color)?\s*:\s*(#[0-9A-Fa-f]{3,6})/
  );
  const ftcColors = findAllRuleProps(
    css,
    /\.ftc-text\b/,
    /(?:^|;)\s*color\s*:\s*(#[0-9A-Fa-f]{3,6})/
  );
  const bannerBg = bannerBgs[bannerBgs.length - 1] || "";
  const appBg = appBgs[appBgs.length - 1] || "";
  const ftcColor = ftcColors[ftcColors.length - 1] || "";
  const ratio = contrastRatio(bannerBg, ftcColor);
  const distinctBg =
    bannerBg.toUpperCase() !== "" &&
    appBg.toUpperCase() !== "" &&
    bannerBg.toUpperCase() !== appBg.toUpperCase();

  check(
    `CSS WCAG 고대비(>=4.5) 및 본문 배경 구별: ${rel}`,
    ratio >= 4.5 && distinctBg,
    `bg=${bannerBg}, appBg=${appBg}, color=${ftcColor}, ratio=${ratio.toFixed(2)}:1`,
    `${ftcColor} on ${bannerBg} = ${ratio.toFixed(2)}:1 (appBg ${appBg}와 구별)`
  );

  const hideBanner = findAllRuleProps(
    css,
    /\.ftc-banner\b|\.ftc-text\b/,
    /(display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0(?:\D|$))/
  );
  check(
    `CSS 배너 숨김 속성 0건: ${rel}`,
    hideBanner.length === 0,
    `숨김 스타일 탐지: ${hideBanner.join(", ")}`,
    "0건"
  );
}

// 3. app.js 검증 (FTC_NOTICE + 모든 document.title 동적 할당 + 금지어 0건 + rel="sponsored")
for (const rel of APP_JS_TARGETS) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    check(`JS 존재: ${rel}`, false, "파일 없음");
    continue;
  }
  const cleanJs = stripJsComments(fs.readFileSync(full, "utf8"));
  check(
    `JS 내부 시트 공식 문구: ${rel}`,
    cleanJs.includes(REQUIRED_PHRASE),
    "FTC_NOTICE 공식 문구 불일치",
    "일치"
  );
  const titleAssigns = [...cleanJs.matchAll(/document\.title\s*=\s*([^;\n]+)/g)];
  const allTitlesOk =
    titleAssigns.length >= 2 &&
    titleAssigns.every((m) => /쿠팡\s*파트너스/.test(m[1]));
  check(
    `JS document.title 전체 쿠팡 파트너스 표기: ${rel}`,
    allTitlesOk,
    `할당문 ${titleAssigns.length}건 중 누락 존재`,
    `${titleAssigns.length}건 모두 표기`
  );
  const hitBanned = BANNED_PATTERNS.find((re) => re.test(cleanJs));
  check(
    `JS 금지/조건부/모순 문구 0건: ${rel}`,
    !hitBanned,
    hitBanned ? `금지 패턴 탐지: ${hitBanned}` : "",
    "0건"
  );
}

// 4. 데이터 파일 금지/조건부 문구 검사
for (const d of DATA_DIRS) {
  const fullDir = path.join(ROOT, d);
  if (!fs.existsSync(fullDir)) {
    check(`데이터 폴더 존재: ${d}`, false, "폴더 없음");
    continue;
  }
  const jsFiles = fs
    .readdirSync(fullDir)
    .filter((f) => f.endsWith(".js"));
  for (const f of jsFiles) {
    const rel = path.join(d, f);
    const clean = stripJsComments(fs.readFileSync(path.join(fullDir, f), "utf8"));
    const hit = BANNED_PATTERNS.find((re) => re.test(clean));
    check(
      `데이터 금지 문구 0건: ${rel}`,
      !hit,
      hit ? `금지 패턴 탐지: ${hit}` : "",
      "0건"
    );
  }
}

// 5. 15KB 상한 검증 (폴더 부재 시 FAIL)
function walkSize(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkSize(p);
    else {
      const sz = fs.statSync(p).size;
      const rel = path.relative(ROOT, p);
      check(
        `15KB 상한: ${rel}`,
        sz <= MAX_BYTES,
        `${sz}B > ${MAX_BYTES}B`,
        `${sz}B / ${MAX_BYTES}B`
      );
    }
  }
}

for (const d of SIZE_CHECK_DIRS) {
  const full = path.join(ROOT, d);
  if (!fs.existsSync(full)) {
    check(`15KB 검사 폴더 존재: ${d}`, false, "폴더 없음");
    continue;
  }
  walkSize(full);
}

for (const c of checks) {
  console.log(
    `${c.ok ? "[PASS]" : "[FAIL]"} ${c.label}${c.detail ? ` (${c.detail})` : ""}`
  );
}

if (errors.length > 0) {
  console.error(`\nTOTAL FAIL: ${errors.length}`);
  process.exit(1);
}
console.log(`\nALL PASS (${checks.length} checks)`);
