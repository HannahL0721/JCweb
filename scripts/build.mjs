#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ICONS_DIR = path.join(ROOT, "assets", "icons");
const DIST_CHROME = path.join(ROOT, "dist", "chrome");
const DIST_SAFARI = path.join(ROOT, "dist", "safari");
const DIST_USERSCRIPT = path.join(ROOT, "dist", "hkjc-app-mode.user.js");
const DIST_CHROME_ZIP = path.join(ROOT, "dist", "hkjc-chrome.zip");
const DOCS_DIR = path.join(ROOT, "docs");
const DOCS_DOWNLOADS_DIR = path.join(DOCS_DIR, "downloads");
const DOCS_ASSETS_DIR = path.join(DOCS_DIR, "assets");

const GITHUB_OWNER = "HannahL0721";
const GITHUB_REPO = "JCweb";
const GITHUB_REPO_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;
const GITHUB_PAGES_URL = `https://${GITHUB_OWNER.toLowerCase()}.github.io/${GITHUB_REPO}`;
const USERSCRIPT_PUBLIC_URL = `${GITHUB_PAGES_URL}/downloads/hkjc-app-mode.user.js`;

const CONTENT_MODULE_ORDER = [
  "src/shared/routes.js",
  "src/shared/allup-math.js",
  "src/shared/storage.js",
  "src/shared/dom-bridge.js",
  "src/content/shell-ui.js",
  "src/content/main.js",
];

const ICON_SIZES = [16, 32, 48, 128, 256, 512];

function ensureIcons() {
  const missing = ICON_SIZES.some(
    (s) => !fs.existsSync(path.join(ICONS_DIR, `icon-${s}.png`))
  );
  if (missing) {
    execFileSync("python3", [path.join(ROOT, "scripts", "generate-icons.py")], {
      stdio: "inherit",
    });
  }
}

function stripEsmSyntax(source) {
  return source
    .replace(/^\s*import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
    .replace(/^\s*export\s+(?=(?:async\s+)?(?:function|const|let|var|class)\b)/gm, "");
}

function bundleContentScript() {
  const parts = [
    "/* HKJC 3-in-1 App Mode Extension — Generated content.js (zero external deps) */",
    "(function () {",
    '  "use strict";',
  ];

  for (const rel of CONTENT_MODULE_ORDER) {
    const abs = path.join(ROOT, rel);
    const code = fs.readFileSync(abs, "utf8");
    parts.push(`\n  /* --- ${rel} --- */`);
    parts.push(stripEsmSyntax(code).trim());
  }

  parts.push("})();\n");
  return parts.join("\n");
}

function createManifest(target) {
  const manifest = {
    manifest_version: 3,
    name: "HKJC 3-in-1 App 模式",
    short_name: "HKJC App",
    version: "1.0.0",
    description:
      "將 bet.hkjc.com（足球・賽馬・六合彩）手機網頁轉換為 App 介面，完整保留官方安全登入與投注確認。",
    permissions: ["storage"],
    host_permissions: ["https://bet.hkjc.com/*"],
    action: {
      default_title: "HKJC App 模式",
      default_popup: "popup.html",
      default_icon: {
        16: "icons/icon-16.png",
        32: "icons/icon-32.png",
        48: "icons/icon-48.png",
        128: "icons/icon-128.png",
      },
    },
    icons: {
      16: "icons/icon-16.png",
      32: "icons/icon-32.png",
      48: "icons/icon-48.png",
      128: "icons/icon-128.png",
      256: "icons/icon-256.png",
      512: "icons/icon-512.png",
    },
    content_scripts: [
      {
        matches: ["https://bet.hkjc.com/*"],
        css: ["content.css"],
        js: ["content.js"],
        run_at: "document_start",
      },
    ],
  };

  if (target === "safari") {
    manifest.browser_specific_settings = {
      safari: {
        strict_min_version: "15.4",
      },
    };
  }

  return JSON.stringify(manifest, null, 2) + "\n";
}

function writeTarget(outDir, target, bundledContentJs, contentCss) {
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(outDir, "icons"), { recursive: true });

  fs.writeFileSync(path.join(outDir, "manifest.json"), createManifest(target), "utf8");
  fs.writeFileSync(path.join(outDir, "content.js"), bundledContentJs, "utf8");
  fs.writeFileSync(path.join(outDir, "content.css"), contentCss, "utf8");

  for (const file of ["popup.html", "popup.css", "popup.js"]) {
    fs.copyFileSync(
      path.join(ROOT, "src", "popup", file),
      path.join(outDir, file)
    );
  }

  for (const size of ICON_SIZES) {
    fs.copyFileSync(
      path.join(ICONS_DIR, `icon-${size}.png`),
      path.join(outDir, "icons", `icon-${size}.png`)
    );
  }
}

function buildUserscript(bundledContentJs, contentCss) {
  const header = [
    "// ==UserScript==",
    "// @name         HKJC 3-in-1 App 模式",
    `// @namespace    ${GITHUB_REPO_URL}`,
    "// @version      1.0.0",
    "// @description  將 bet.hkjc.com（足球・賽馬・六合彩）手機網頁轉換為 App 介面，完整保留官方安全登入與投注確認。",
    `// @homepageURL  ${GITHUB_PAGES_URL}/`,
    "// @supportURL   https://t.me/r4e954",
    `// @updateURL   ${USERSCRIPT_PUBLIC_URL}`,
    `// @downloadURL ${USERSCRIPT_PUBLIC_URL}`,
    "// @match        https://bet.hkjc.com/*",
    "// @run-at       document-start",
    "// @grant        none",
    "// ==/UserScript==",
    "",
  ].join("\n");

  const cssInjector = [
    "(function () {",
    '  "use strict";',
    '  const STYLE_ID = "hkjc-app-mode-userscript-css";',
    `  const CSS_TEXT = ${JSON.stringify(contentCss)};`,
    "  function injectStyle() {",
    "    if (document.getElementById(STYLE_ID)) return;",
    "    const target = document.head || document.documentElement;",
    "    if (!target) return;",
    '    const style = document.createElement("style");',
    "    style.id = STYLE_ID;",
    "    style.textContent = CSS_TEXT;",
    "    target.appendChild(style);",
    "  }",
    "  injectStyle();",
    '  if (document.readyState === "loading") {',
    '    document.addEventListener("DOMContentLoaded", injectStyle, { once: true });',
    "  }",
    "})();",
    "",
  ].join("\n");

  return header + cssInjector + bundledContentJs;
}

function buildChromeZip() {
  if (fs.existsSync(DIST_CHROME_ZIP)) {
    fs.rmSync(DIST_CHROME_ZIP, { force: true });
  }
  const py = [
    "import os, sys, zipfile",
    "src, out = sys.argv[1], sys.argv[2]",
    "with zipfile.ZipFile(out, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:",
    "    for root, dirs, files in os.walk(src):",
    "        dirs.sort()",
    "        for name in sorted(files):",
    "            full = os.path.join(root, name)",
    "            rel = os.path.relpath(full, src).replace(os.sep, '/')",
    "            zf.write(full, rel)",
  ].join("\n");
  execFileSync("python3", ["-c", py, DIST_CHROME, DIST_CHROME_ZIP], {
    stdio: "inherit",
  });
}

function syncDocsArtifacts() {
  fs.mkdirSync(DOCS_DOWNLOADS_DIR, { recursive: true });
  fs.mkdirSync(DOCS_ASSETS_DIR, { recursive: true });
  fs.copyFileSync(
    DIST_USERSCRIPT,
    path.join(DOCS_DOWNLOADS_DIR, "hkjc-app-mode.user.js")
  );
  fs.copyFileSync(
    DIST_CHROME_ZIP,
    path.join(DOCS_DOWNLOADS_DIR, "hkjc-chrome.zip")
  );
  fs.copyFileSync(
    path.join(ICONS_DIR, "icon-128.png"),
    path.join(DOCS_ASSETS_DIR, "icon-128.png")
  );
  fs.writeFileSync(path.join(DOCS_DIR, ".nojekyll"), "", "utf8");
}

function main() {
  ensureIcons();
  const bundledJs = bundleContentScript();
  const contentCss = fs.readFileSync(
    path.join(ROOT, "src", "content", "content.css"),
    "utf8"
  );

  writeTarget(DIST_CHROME, "chrome", bundledJs, contentCss);
  writeTarget(DIST_SAFARI, "safari", bundledJs, contentCss);

  // Single-file Userscript (iPhone Safari Userscripts / Stay & Android Tampermonkey)
  const userscript = buildUserscript(bundledJs, contentCss);
  fs.writeFileSync(DIST_USERSCRIPT, userscript, "utf8");

  // Root-level ZIP archive for Android Mises / Kiwi / Lemur Browser
  buildChromeZip();

  // Sync release files to docs/ for GitHub Pages one-click install & auto-updates
  syncDocsArtifacts();

  // Syntax check generated bundles
  execFileSync(process.execPath, ["--check", path.join(DIST_CHROME, "content.js")]);
  execFileSync(process.execPath, ["--check", path.join(DIST_SAFARI, "content.js")]);
  execFileSync(process.execPath, ["--check", path.join(DIST_CHROME, "popup.js")]);
  execFileSync(process.execPath, ["--check", DIST_USERSCRIPT]);
  execFileSync(process.execPath, [
    "--check",
    path.join(DOCS_DOWNLOADS_DIR, "hkjc-app-mode.user.js"),
  ]);

  console.log(
    "Built dist/chrome/, dist/safari/, dist/hkjc-chrome.zip, dist/hkjc-app-mode.user.js, and synced docs/downloads/ successfully."
  );
}

main();
