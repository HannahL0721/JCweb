import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import {
  parseHkjcRoute,
  shouldEnableAppMode,
  getThemeForVertical,
  getVerticalHomePath,
} from "../src/shared/routes.js";
import {
  readLeftMenuItems,
  readBetslipSummary,
  readBetslipLegs,
  applyPendingMixAllUp,
  applyNativeBetslipAllUp,
  autoSelectAllMixAllUpPools,
  readMixAllUpDetailState,
  applyClientFilter,
  clearClientFilter,
  triggerNativeSelector,
  triggerNativeTab,
  triggerRealAddToSlip,
  readCurrentLanguage,
} from "../src/shared/dom-bridge.js";
import {
  getAvailableFormulas,
  calculateAllUp,
  formatHkDollar,
} from "../src/shared/allup-math.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function makeMockElement({ id = "", className = "", textContent = "", attrs = {}, children = {}, disabled = false } = {}) {
  const attrMap = new Map(Object.entries(attrs));
  return {
    id,
    className,
    textContent,
    disabled,
    clicked: 0,
    style: {},
    click() {
      this.clicked += 1;
    },
    getAttribute(name) {
      return attrMap.has(name) ? attrMap.get(name) : null;
    },
    setAttribute(name, val) {
      attrMap.set(name, String(val));
    },
    removeAttribute(name) {
      attrMap.delete(name);
    },
    querySelector(sel) {
      return children[sel] || null;
    },
  };
}

test("parseHkjcRoute handles Football, Racing, Mark Six, and English paths", () => {
  assert.deepEqual(parseHkjcRoute("/ch/football/home"), {
    vertical: "football",
    lang: "ch",
    section: "home",
    matchId: null,
    isMatchDetail: false,
    isMixAllUp: false,
    isInPlay: false,
    isCashOut: false,
    pathname: "/ch/football/home",
  });

  assert.deepEqual(parseHkjcRoute("/ch/football/inplay"), {
    vertical: "football",
    lang: "ch",
    section: "inplay",
    matchId: null,
    isMatchDetail: false,
    isMixAllUp: false,
    isInPlay: true,
    isCashOut: false,
    pathname: "/ch/football/inplay",
  });

  const detail = parseHkjcRoute("/ch/football/allodds/50082628");
  assert.equal(detail.vertical, "football");
  assert.equal(detail.isMatchDetail, true);
  assert.equal(detail.matchId, "50082628");

  const racingHome = parseHkjcRoute("/ch/racing/home/2026-12-23/HV/1");
  assert.equal(racingHome.vertical, "racing");
  assert.equal(racingHome.lang, "ch");
  assert.equal(racingHome.section, "home");

  const racingWp = parseHkjcRoute("/en/racing/wp/2026-12-23/HV/1");
  assert.equal(racingWp.vertical, "racing");
  assert.equal(racingWp.lang, "en");
  assert.equal(racingWp.section, "wp");

  const m6 = parseHkjcRoute("/ch/marksix");
  assert.equal(m6.vertical, "marksix");
  assert.equal(m6.lang, "ch");

  assert.equal(getVerticalHomePath("racing", "en"), "/en/racing/home");
  assert.equal(getThemeForVertical("football").primary, "#009944");
  assert.equal(getThemeForVertical("racing").primary, "#122c68");
  assert.equal(getThemeForVertical("marksix").primary, "#d62d2d");
});

test("shouldEnableAppMode resolves auto, always, and off properly", () => {
  assert.equal(
    shouldEnableAppMode({ mode: "auto", viewportWidth: 390, isCoarsePointer: false, userAgent: "Desktop" }),
    true
  );
  assert.equal(
    shouldEnableAppMode({ mode: "auto", viewportWidth: 1440, isCoarsePointer: false, userAgent: "Mozilla/5.0 Macintosh" }),
    false
  );
  assert.equal(
    shouldEnableAppMode({ mode: "auto", viewportWidth: 1440, isCoarsePointer: true, userAgent: "Desktop" }),
    true
  );
  assert.equal(
    shouldEnableAppMode({ mode: "auto", viewportWidth: 1200, isCoarsePointer: false, userAgent: "iPhone Safari" }),
    true
  );
  assert.equal(
    shouldEnableAppMode({ mode: "always", viewportWidth: 1440, isCoarsePointer: false, userAgent: "Macintosh" }),
    true
  );
  assert.equal(
    shouldEnableAppMode({ mode: "off", viewportWidth: 390, isCoarsePointer: true, userAgent: "iPhone" }),
    false
  );
});

test("dom-bridge reads left menu items and betslip summary without touching password value", () => {
  const menuItems = [
    makeMockElement({ id: "had", className: "cursor-pointer active", textContent: " 主客和 " }),
    makeMockElement({ id: "inplay", className: "cursor-pointer", textContent: "即場投注" }),
  ];

  let passwordValueAccessed = false;
  const pwdInput = makeMockElement({ id: "login-password-input" });
  Object.defineProperty(pwdInput, "value", {
    get() {
      passwordValueAccessed = true;
      return "SECRET";
    },
  });

  const doc = {
    querySelectorAll(sel) {
      if (sel === "div.leftMenuMain ul > li") return menuItems;
      if (sel.includes("input[id^=\"fb_\"]")) return [{ id: "fb_HAD_1" }, { id: "fb_HAD_2" }];
      return [];
    },
    querySelector(sel) {
      if (sel === '[data-testid="bet_totalNumberOfBets_value"]') return makeMockElement({ textContent: "3" });
      if (sel === '[data-testid="bet_totalAmount_value"]') return makeMockElement({ textContent: "150" });
      if (sel === ".AddToSlip") return makeMockElement({ disabled: false });
      if (sel === "#login-account-input, #login-password-input") return pwdInput;
      if (sel === ".topMenuLang") return makeMockElement({ textContent: "ENG" });
      return null;
    },
  };

  const parsedMenu = readLeftMenuItems(doc);
  assert.equal(parsedMenu.length, 2);
  assert.equal(parsedMenu[0].active, true);
  assert.equal(parsedMenu[0].selector, "div.leftMenuMain li#had");

  const slip = readBetslipSummary(doc);
  assert.equal(slip.betCount, 3);
  assert.equal(slip.totalAmount, "150");
  assert.equal(slip.pendingChecks, 2);
  assert.equal(slip.canAddToSlip, true);
  assert.equal(slip.needsLogin, true);
  assert.equal(passwordValueAccessed, false, "Must NEVER read login password input .value");
  assert.equal(readCurrentLanguage(doc, "/ch/football/home"), "ch");
});

test("dom-bridge applyClientFilter toggles attribute non-destructively", () => {
  const row1 = makeMockElement({
    textContent: "FB0865 艾利雅德 希拉爾",
    children: { ".inplay-clock-con": makeMockElement({ textContent: "45+1'" }) },
  });
  const row2 = makeMockElement({
    textContent: "FB0866 阿仙奴 車路士",
    children: { ".inplay-clock-con": makeMockElement({ textContent: "" }) },
  });

  const rows = [row1, row2];
  const doc = {
    querySelectorAll(sel) {
      if (sel.includes(".match-row-container")) return rows;
      if (sel === "[data-hkjc-filter-hidden]") return rows.filter((r) => r.getAttribute("data-hkjc-filter-hidden") === "true");
      return [];
    },
  };

  const stats1 = applyClientFilter(doc, { vertical: "football", query: "阿仙奴", inplayOnly: false });
  assert.deepEqual(stats1, { total: 2, visible: 1 });
  assert.equal(row1.getAttribute("data-hkjc-filter-hidden"), "true");
  assert.equal(row2.getAttribute("data-hkjc-filter-hidden"), null);

  const stats2 = applyClientFilter(doc, { vertical: "football", query: "", inplayOnly: true });
  assert.deepEqual(stats2, { total: 2, visible: 1 });
  assert.equal(row1.getAttribute("data-hkjc-filter-hidden"), null);
  assert.equal(row2.getAttribute("data-hkjc-filter-hidden"), "true");

  clearClientFilter(doc);
  assert.equal(row1.getAttribute("data-hkjc-filter-hidden"), null);
  assert.equal(row2.getAttribute("data-hkjc-filter-hidden"), null);
});

test("dom-bridge provides mobile fallback pills and clicks mobile product tabs", () => {
  const emptyDoc = {
    querySelectorAll() {
      return [];
    },
  };
  const fbPills = readLeftMenuItems(emptyDoc, "football", "ch");
  assert.equal(fbPills.length, 4);
  assert.equal(fbPills[0].href, "/ch/football/home");
  assert.ok(fbPills.some((p) => p.href === "/ch/football/inplay"));
  assert.ok(fbPills.some((p) => p.href === "/ch/football/mixallup"));
  assert.ok(fbPills.some((p) => p.href === "/ch/football/cashout"));

  const mobileRacingTab = makeMockElement({ className: "product-tab Int_Racing" });
  const mobileDoc = {
    querySelector(sel) {
      if (sel.includes("a.product-tab.Int_Racing")) return mobileRacingTab;
      return null;
    },
  };
  assert.equal(triggerNativeTab(mobileDoc, "racing", "ch"), true);
  assert.equal(mobileRacingTab.clicked, 1);
});

test("dom-bridge triggerNativeSelector hard-blocks unsafe selectors", () => {
  const dangerousBtn = makeMockElement({
    id: "submit",
    attrs: { "data-testid": "bet_placeBet_button" },
  });
  const doc = {
    querySelector(sel) {
      if (sel === "#submit") return dangerousBtn;
      return makeMockElement({ id: "safe-btn" });
    },
  };

  assert.throws(() => triggerNativeSelector(doc, 'button[data-testid="bet_placeBet_button"]'));
  assert.throws(() => triggerNativeSelector(doc, "div.signIn.cta_yellow"));
  assert.throws(() => triggerNativeSelector(doc, "#login-password-input"));
  assert.throws(() => triggerNativeSelector(doc, "#submit"));
  assert.equal(dangerousBtn.clicked, 0);
  assert.equal(triggerNativeSelector(doc, "div.leftMenuMain li#inplay"), true);
});

test("built dist/chrome and dist/safari manifests, bundles, and PNG icons are valid", () => {
  for (const target of ["chrome", "safari"]) {
    const dir = path.join(ROOT, "dist", target);
    const manifestPath = path.join(dir, "manifest.json");
    assert.ok(fs.existsSync(manifestPath), `Missing ${manifestPath}`);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

    assert.equal(manifest.manifest_version, 3);
    assert.deepEqual(manifest.permissions, ["storage"]);
    assert.deepEqual(manifest.host_permissions, ["https://bet.hkjc.com/*"]);
    assert.equal(manifest.action.default_popup, "popup.html");

    for (const relFile of ["content.js", "content.css", "popup.html", "popup.css", "popup.js"]) {
      assert.ok(fs.existsSync(path.join(dir, relFile)), `Missing ${target}/${relFile}`);
    }

    for (const size of [16, 32, 48, 128, 256, 512]) {
      const iconPath = path.join(dir, "icons", `icon-${size}.png`);
      assert.ok(fs.existsSync(iconPath), `Missing ${target}/icons/icon-${size}.png`);
      const buf = fs.readFileSync(iconPath);
      assert.ok(buf.subarray(0, 8).equals(PNG_MAGIC), `Invalid PNG signature: ${iconPath}`);
    }

    const contentJs = fs.readFileSync(path.join(dir, "content.js"), "utf8");
    assert.equal(contentJs.includes("eval("), false);
    assert.equal(contentJs.includes("new Function"), false);
    assert.ok(contentJs.includes("viewport-fit=cover"));
    assert.ok(contentJs.includes("globalThis.browser"));

    // Confirm no external fetch/XHR calls exist in generated content script
    assert.equal(/\bfetch\s*\(/.test(contentJs), false);
    assert.equal(/XMLHttpRequest/.test(contentJs), false);

    // Syntax validation
    execFileSync(process.execPath, ["--check", path.join(dir, "content.js")]);
  }
});

test("allup-math computes exact HKJC combination counts, stake, payout, and net return", () => {
  assert.deepEqual(getAvailableFormulas(1), []);
  assert.deepEqual(getAvailableFormulas(2), ["2X1", "2X3"]);
  assert.deepEqual(getAvailableFormulas(3), ["3X1", "3X3", "3X4", "3X6", "3X7"]);

  const c2x1 = calculateAllUp({ oddsList: [18.0, 1.08], formula: "2X1", unitStake: 10 });
  assert.equal(c2x1.betCount, 1);
  assert.equal(c2x1.totalStake, 10);
  assert.equal(c2x1.maxPayout, 194.4);
  assert.equal(c2x1.maxNetReturn, 184.4);
  assert.equal(formatHkDollar(c2x1.maxPayout), "$194.40");

  const c2x3 = calculateAllUp({ oddsList: [2.0, 3.0], formula: "2X3", unitStake: 10 });
  assert.equal(c2x3.betCount, 3);
  assert.equal(c2x3.totalStake, 30);
  assert.equal(c2x3.maxPayout, 110); // (2+3+6)*10

  const c3x1 = calculateAllUp({ oddsList: [2.0, 3.0, 4.0], formula: "3X1", unitStake: 10 });
  assert.equal(c3x1.betCount, 1);
  assert.equal(c3x1.totalStake, 10);
  assert.equal(c3x1.maxPayout, 240);

  const c3x3 = calculateAllUp({ oddsList: [2.0, 3.0, 4.0], formula: "3X3", unitStake: 10 });
  assert.equal(c3x3.betCount, 3);
  assert.equal(c3x3.maxPayout, 260); // (6+8+12)*10

  const c3x4 = calculateAllUp({ oddsList: [2.0, 3.0, 4.0], formula: "3X4", unitStake: 10 });
  assert.equal(c3x4.betCount, 4);
  assert.equal(c3x4.maxPayout, 500); // 260 + 240

  const c3x6 = calculateAllUp({ oddsList: [2.0, 3.0, 4.0], formula: "3X6", unitStake: 10 });
  assert.equal(c3x6.betCount, 6);
  assert.equal(c3x6.maxPayout, 350); // (2+3+4+6+8+12)*10

  const c3x7 = calculateAllUp({ oddsList: [2.0, 3.0, 4.0], formula: "3X7", unitStake: 10 });
  assert.equal(c3x7.betCount, 7);
  assert.equal(c3x7.maxPayout, 590);

  assert.equal(calculateAllUp({ oddsList: [2, 2, 2, 2], formula: "4X1", unitStake: 10 }).betCount, 1);
  assert.equal(calculateAllUp({ oddsList: [2, 2, 2, 2], formula: "4X11", unitStake: 10 }).betCount, 11);
  assert.equal(calculateAllUp({ oddsList: [2, 2, 2, 2], formula: "4X15", unitStake: 10 }).betCount, 15);
});

test("dom-bridge reads betslip football legs and prechecks mixallup safely", () => {
  const row1 = makeMockElement({
    className: "bet-line fb-bet-line",
    textContent: "FB0865 艾利雅德 對 希拉爾 主客和 H@18.00",
    children: {
      ".title": makeMockElement({ textContent: "FB0865 主客和" }),
      ".content": makeMockElement({ textContent: "艾利雅德 對 希拉爾 H@18.00" }),
    },
  });
  const row2 = makeMockElement({
    className: "bet-line fb-bet-line",
    textContent: "FB0883 盧沙爾SC 對 艾加拉法 主客和 H@1.08",
    children: {
      ".title": makeMockElement({ textContent: "FB0883 主客和" }),
      ".content": makeMockElement({ textContent: "盧沙爾SC 對 艾加拉法 H@1.08" }),
    },
  });
  const slipDoc = {
    querySelectorAll(sel) {
      if (sel.includes("#betslip-panel")) return [row1, row2];
      return [];
    },
  };
  const legs = readBetslipLegs(slipDoc);
  assert.equal(legs.length, 2);
  assert.equal(legs[0].frontId, "FB0865");
  assert.equal(legs[0].odds, 18);
  assert.equal(legs[1].frontId, "FB0883");
  assert.equal(legs[1].odds, 1.08);

  const cb1 = makeMockElement({ id: "fb_MIXALLUP_50082628" });
  cb1.checked = false;
  const cb2 = makeMockElement({ id: "fb_MIXALLUP_50082626" });
  cb2.checked = true;
  const mixDoc = {
    querySelector(sel) {
      if (sel.includes("FB0865_box")) return cb1;
      if (sel.includes("FB0883_box")) return cb2;
      return null;
    },
  };
  const applied = applyPendingMixAllUp(mixDoc, { frontIds: ["FB0865", "FB0883"] });
  assert.deepEqual(applied, { matched: 2, total: 2 });
  assert.equal(cb1.clicked, 1);
  assert.equal(cb2.clicked, 0);
});

test("triggerRealAddToSlip picks mobile addToBetslip_button over hidden desktop add_button_2", () => {
  const hiddenDesktopBtn = makeMockElement({ className: "AddToSlip" });
  const realMobileBtn = makeMockElement({ className: "AddToSlip" });
  const doc = {
    querySelector(sel) {
      if (sel === '[data-testid="addToBetslip_button"]') return realMobileBtn;
      if (sel === ".AddToSlip") return hiddenDesktopBtn;
      return null;
    },
  };
  assert.equal(triggerRealAddToSlip(doc), true);
  assert.equal(realMobileBtn.clicked, 1);
  assert.equal(hiddenDesktopBtn.clicked, 0);
});

test("readBetslipLegs parses real _AllUp_box lines and skips summary rows", () => {
  const box1 = makeMockElement({ attrs: { "data-testid": "bet_FB0865_AllUp_box" } });
  const box2 = makeMockElement({ attrs: { "data-testid": "bet_FB0883_AllUp_box" } });
  const single1 = makeMockElement({
    className: "bet-line fb-bet-line bet-line-collapse",
    textContent: "FB0865 | 主客和 過關 主@24.00",
    children: {
      'input[data-testid$="_AllUp_box"]': box1,
      '[data-testid^="bet_"][data-testid$="_frontID"], .title': makeMockElement({ textContent: "FB0865 | 主客和" }),
      ".collapse-betline .title-text": makeMockElement({ textContent: "主" }),
      ".collapse-betline .odds-value": makeMockElement({ textContent: "24.00" }),
    },
  });
  const single2 = makeMockElement({
    className: "bet-line fb-bet-line bet-line-collapse",
    textContent: "FB0883 | 主客和 過關 和@7.00",
    children: {
      'input[data-testid$="_AllUp_box"]': box2,
      '[data-testid^="bet_"][data-testid$="_frontID"], .title': makeMockElement({ textContent: "FB0883 | 主客和" }),
      ".collapse-betline .title-text": makeMockElement({ textContent: "和" }),
      ".collapse-betline .odds-value": makeMockElement({ textContent: "7.00" }),
    },
  });
  const summaryRow = makeMockElement({
    className: "bet-line fb-bet-line",
    textContent: "過關 3x1 FB0865 主客和 主@24.00",
  });
  const doc = {
    querySelectorAll(sel) {
      if (sel.includes("#betslip-panel")) return [single1, single2, summaryRow];
      return [];
    },
  };
  const legs = readBetslipLegs(doc);
  assert.equal(legs.length, 2);
  assert.equal(legs[0].allUpBoxTestId, "bet_FB0865_AllUp_box");
  assert.equal(legs[0].odds, 24);
  assert.equal(legs[1].allUpBoxTestId, "bet_FB0883_AllUp_box");
  assert.equal(legs[1].odds, 7);
});

test("applyNativeBetslipAllUp ticks native boxes, picks formula, sets stake, clicks alupSend, and removes merged singles safely", async () => {
  const b1 = makeMockElement({ attrs: { "data-testid": "bet_FB0865_AllUp_box" } });
  b1.checked = false;
  const b2 = makeMockElement({ attrs: { "data-testid": "bet_FB0883_AllUp_box" } });
  b2.checked = false;
  const del1 = makeMockElement({ className: "switch-btn-icon open-btn-icon" });
  const del2 = makeMockElement({ className: "switch-btn-icon open-btn-icon" });
  const row1 = makeMockElement({
    className: "bet-line fb-bet-line",
    children: {
      'input[data-testid$="_AllUp_box"]': b1,
      ".title .switch-btn-icon, .title .open-btn-icon": del1,
    },
  });
  const row2 = makeMockElement({
    className: "bet-line fb-bet-line",
    children: {
      'input[data-testid$="_AllUp_box"]': b2,
      ".title .switch-btn-icon, .title .open-btn-icon": del2,
    },
  });

  const formulaBtn = makeMockElement({ id: "panelAllupFormula" });
  const opt3x4 = makeMockElement({ className: "dropdown-item", textContent: "3x4" });
  const stakeInput = makeMockElement({ className: "OfInnerInput" });
  stakeInput.value = "10";
  let alupCount = 0;
  const alupSend = makeMockElement({ className: "alupBtn send alupSend" });
  alupSend.click = function () {
    this.clicked += 1;
    alupCount += 1; // Simulate HKJC adding the new All-Up ticket row
  };
  const placeBetBtn = makeMockElement({ attrs: { "data-testid": "bet_placeBet_button" } });

  const doc = {
    querySelectorAll(sel) {
      if (sel === '#betslip-panel input[data-testid$="_AllUp_box"]') return [b1, b2];
      if (sel === '#betslip-panel [data-testid="bet_alup_title"]') {
        return alupCount > 0 ? [makeMockElement({ textContent: "過關 3x4" })] : [];
      }
      if (sel === "#betslip-panel .bet-line") return [row1, row2];
      return [];
    },
    querySelector(sel) {
      if (sel === "#panelAllupFormula") return formulaBtn;
      if (sel === ".allup-container .dropdown-menu") {
        return { querySelectorAll: () => [opt3x4] };
      }
      if (sel === ".allup-container input.OfInnerInput") return stakeInput;
      if (sel === ".allup-add-container .alupSend") return alupSend;
      if (sel.includes("bet_placeBet_button")) return placeBetBtn;
      return null;
    },
  };

  const res = await applyNativeBetslipAllUp(doc, {
    allUpBoxTestIds: ["bet_FB0865_AllUp_box", "bet_FB0883_AllUp_box"],
    formula: "3X4",
    unitStake: 20,
    removeSingles: true,
    delayMs: 0,
  });
  assert.equal(res.ok, true);
  assert.equal(res.alupCreated, true);
  assert.equal(res.removedSingles, 2);
  assert.equal(del1.clicked, 1);
  assert.equal(del2.clicked, 1);
  assert.equal(b1.clicked, 1);
  assert.equal(b2.clicked, 1);
  assert.equal(formulaBtn.clicked, 1);
  assert.equal(opt3x4.clicked, 1);
  assert.equal(stakeInput.value, "20");
  assert.equal(alupSend.clicked, 1);
  assert.equal(placeBetBtn.clicked, 0, "MUST NEVER auto-click bet_placeBet_button");

  // Also confirm removeSingles: false leaves source singles untouched
  del1.clicked = 0;
  del2.clicked = 0;
  alupCount = 0;
  b1.checked = false;
  b2.checked = false;
  const resKeep = await applyNativeBetslipAllUp(doc, {
    allUpBoxTestIds: ["bet_FB0865_AllUp_box", "bet_FB0883_AllUp_box"],
    formula: "3X4",
    unitStake: 20,
    removeSingles: false,
    delayMs: 0,
  });
  assert.equal(resKeep.removedSingles, 0);
  assert.equal(del1.clicked, 0);
  assert.equal(del2.clicked, 0);
});

test("MIXALLUP_DETAIL auto-selects 全選, tracks A/B/C matches, and triggers calculator AddToSlip", () => {
  const clearSpan = makeMockElement({ textContent: "清除" });
  const allSpan = makeMockElement({ textContent: "全選" });
  const mixAddBtn = makeMockElement({ className: "AddToSlip" });
  const detailDoc = {
    querySelectorAll(sel) {
      if (sel === ".mixallup-detail-calculator .quick-select span") return [clearSpan, allSpan];
      if (sel === ".mixallup-detail-calculator .matches .match") return [{}, {}, {}];
      if (sel === ".mixallup-detail-calculator .matches .match-tick.selected") return [{}, {}, {}];
      return [];
    },
    querySelector(sel) {
      if (sel === "section.MIXALLUP_DETAIL") return {};
      if (sel === "#ddAllupFormula") return makeMockElement({ textContent: "3x1" });
      if (sel === ".allup-cal-panel-set .AddToSlip") return mixAddBtn;
      return null;
    },
  };

  assert.equal(autoSelectAllMixAllUpPools(detailDoc), true);
  assert.equal(allSpan.clicked, 1);
  assert.equal(clearSpan.clicked, 0);

  const st = readMixAllUpDetailState(detailDoc);
  assert.equal(st.isDetail, true);
  assert.equal(st.totalMatches, 3);
  assert.equal(st.selectedMatches, 3);
  assert.equal(st.formula, "3X1");
  assert.equal(st.canAdd, true);
  assert.equal(st.summaryText, "過關 3X1 · 已選 3/3 場");

  assert.equal(triggerRealAddToSlip(detailDoc), true);
  assert.equal(mixAddBtn.clicked, 1);
});

test("single-file Userscript and Android Chrome root-level ZIP are valid", () => {
  const userJsPath = path.join(ROOT, "dist", "hkjc-app-mode.user.js");
  assert.ok(fs.existsSync(userJsPath), "Missing dist/hkjc-app-mode.user.js");
  const userJs = fs.readFileSync(userJsPath, "utf8");
  assert.ok(userJs.includes("// ==UserScript=="));
  assert.ok(userJs.includes("@match        https://bet.hkjc.com/*"));
  assert.ok(userJs.includes("@grant        none"));
  assert.ok(userJs.includes("hkjc-app-mode-userscript-css"));
  assert.ok(userJs.includes("@version      1.0.1"));
  assert.equal(userJs.includes("tabFeedbackTg"), false);
  assert.equal(userJs.includes("https://t.me/r4e954"), false);
  assert.equal(/\bfetch\s*\(/.test(userJs), false);
  assert.equal(/XMLHttpRequest/.test(userJs), false);
  assert.equal(userJs.includes("eval("), false);
  execFileSync(process.execPath, ["--check", userJsPath]);

  const zipPath = path.join(ROOT, "dist", "hkjc-chrome.zip");
  assert.ok(fs.existsSync(zipPath), "Missing dist/hkjc-chrome.zip");
  const zipBuf = fs.readFileSync(zipPath);
  assert.ok(zipBuf.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04])), "Invalid ZIP header");

  const entriesJson = execFileSync(
    "python3",
    ["-c", "import json,sys,zipfile; print(json.dumps(zipfile.ZipFile(sys.argv[1]).namelist()))", zipPath],
    { encoding: "utf8" }
  );
  const entries = JSON.parse(entriesJson);
  for (const required of ["manifest.json", "content.js", "content.css", "popup.html", "popup.css", "popup.js", "icons/icon-128.png"]) {
    assert.ok(entries.includes(required), `ZIP root missing ${required}`);
  }
});

test("GitHub release artifacts (.gitignore, auto-update URLs, and docs/ GitHub Pages) are synced and safe", () => {
  const gitignorePath = path.join(ROOT, ".gitignore");
  assert.ok(fs.existsSync(gitignorePath), "Missing .gitignore");
  const gitignore = fs.readFileSync(gitignorePath, "utf8");
  assert.ok(gitignore.includes("*.apk"), ".gitignore must exclude *.apk");
  assert.ok(gitignore.includes(".guard/"), ".gitignore must exclude .guard/");
  assert.ok(gitignore.includes("safari-xcode/"), ".gitignore must exclude safari-xcode/");

  const expectedUpdateUrl = "https://hannahl0721.github.io/JCweb/downloads/hkjc-app-mode.user.js";
  const distUserJs = fs.readFileSync(path.join(ROOT, "dist", "hkjc-app-mode.user.js"), "utf8");
  const docsUserJs = fs.readFileSync(path.join(ROOT, "docs", "downloads", "hkjc-app-mode.user.js"), "utf8");
  assert.equal(distUserJs, docsUserJs, "docs/downloads/hkjc-app-mode.user.js must match dist/hkjc-app-mode.user.js");
  assert.ok(distUserJs.includes(`@updateURL   ${expectedUpdateUrl}`));
  assert.ok(distUserJs.includes(`@downloadURL ${expectedUpdateUrl}`));
  assert.ok(distUserJs.includes("@homepageURL  https://hannahl0721.github.io/JCweb/"));

  assert.ok(fs.existsSync(path.join(ROOT, "docs", ".nojekyll")), "Missing docs/.nojekyll");
  assert.ok(fs.existsSync(path.join(ROOT, "docs", "downloads", "hkjc-chrome.zip")), "Missing docs/downloads/hkjc-chrome.zip");
  assert.ok(fs.existsSync(path.join(ROOT, "docs", "assets", "icon-128.png")), "Missing docs/assets/icon-128.png");
  for (const name of ["step1.jpg", "step2.jpg", "step3.jpg", "step3c.jpg", "step3d.jpg", "step4.jpg", "step5.jpg", "step6.jpg"]) {
    assert.ok(fs.existsSync(path.join(ROOT, "docs", "assets", "ios-guide", name)), `Missing iOS guide ${name}`);
  }

  const indexHtml = fs.readFileSync(path.join(ROOT, "docs", "index.html"), "utf8");
  assert.ok(indexHtml.includes("HannahL0721/JCweb"));
  assert.ok(indexHtml.includes("./downloads/hkjc-app-mode.user.js"));
  assert.ok(indexHtml.includes("./downloads/hkjc-chrome.zip"));
  assert.ok(indexHtml.includes("./assets/ios-guide/step6.jpg"));
  assert.equal(indexHtml.includes("https://t.me/r4e954"), false);
});
