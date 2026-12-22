export const FORBIDDEN_CLICK_PATTERN =
  /bet_placeBet_button|signIn|login-password|login-account/i;

function cleanText(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .trim();
}

export function isElementVisible(el) {
  if (!el) return false;
  if (el.hidden) return false;
  if (el.style && (el.style.display === "none" || el.style.visibility === "hidden")) {
    return false;
  }
  return true;
}

export function readLeftMenuItems(doc, vertical = "other", lang = "ch") {
  const items = [];
  const seen = new Set();

  if (doc && typeof doc.querySelectorAll === "function") {
    const nodes = doc.querySelectorAll("div.leftMenuMain ul > li");
    for (const li of nodes) {
      const label = cleanText(li.textContent);
      if (!label) continue;
      const id = li.id || "";
      const key = id || label;
      if (seen.has(key)) continue;
      seen.add(key);

      const cls = String(li.className || "");
      const active = /\bactive\b/i.test(cls) || li.getAttribute("aria-current") === "page";
      items.push({
        id,
        selector: id ? `div.leftMenuMain li#${id}` : "",
        href: "",
        label,
        active,
      });
    }
  }

  if (items.length > 0) return items;

  // Fallback curated quick-navigation pills for real mobile DOM (no .leftMenuMain)
  const safeLang = lang === "en" ? "en" : "ch";
  const path = typeof location !== "undefined" ? location.pathname.toLowerCase() : "";
  const isEn = safeLang === "en";

  const presets = {
    football: [
      { id: "fb_home", label: isEn ? "All Matches" : "所有賽事", href: `/${safeLang}/football/home` },
      { id: "fb_inplay", label: isEn ? "In-Play" : "即場賽事", href: `/${safeLang}/football/inplay` },
      { id: "fb_mixallup", label: isEn ? "All Up" : "過關", href: `/${safeLang}/football/mixallup` },
      { id: "fb_cashout", label: isEn ? "Cash Out" : "派彩快", href: `/${safeLang}/football/cashout` },
    ],
    racing: [
      { id: "rc_home", label: isEn ? "Race Card" : "排位表", href: `/${safeLang}/racing/home` },
      { id: "rc_wp", label: isEn ? "Win/Place" : "獨贏/位置", href: `/${safeLang}/racing/wp` },
      { id: "rc_wpq", label: isEn ? "Q / PQ" : "連贏/位置Q", href: `/${safeLang}/racing/wpq` },
      { id: "rc_tce", label: isEn ? "Tierce" : "三重彩", href: `/${safeLang}/racing/tce` },
      { id: "rc_qtt", label: isEn ? "Quartet" : "四重彩", href: `/${safeLang}/racing/qtt` },
    ],
    marksix: [
      { id: "m6_home", label: isEn ? "Mark Six" : "自選單式", href: `/${safeLang}/marksix` },
      { id: "m6_results", label: isEn ? "Results" : "攪珠結果", href: `/${safeLang}/marksix/results` },
      { id: "m6_fixtures", label: isEn ? "Fixtures" : "攪珠日期", href: `/${safeLang}/marksix/fixtures` },
      { id: "m6_stat", label: isEn ? "Stats" : "攪珠統計", href: `/${safeLang}/marksix/statistics` },
    ],
  };

  const list = presets[vertical] || [];
  return list.map((item) => ({
    ...item,
    selector: "",
    active: path === item.href.toLowerCase() || path.startsWith(item.href.toLowerCase() + "/"),
  }));
}

export function readTopSubMenuItems(doc) {
  if (!doc || typeof doc.querySelectorAll !== "function") return [];
  const nodes = doc.querySelectorAll("div.topMenu ul > li");
  const items = [];
  const seen = new Set();

  for (const li of nodes) {
    const label = cleanText(li.textContent);
    if (!label) continue;
    const id = li.id || "";
    const key = id || label;
    if (seen.has(key)) continue;
    seen.add(key);

    items.push({
      id,
      selector: id ? `div.topMenu li#${id}` : "",
      label,
    });
  }
  return items;
}

export function autoSelectAllMixAllUpPools(doc) {
  if (!doc || typeof doc.querySelectorAll !== "function") return false;
  const spans = doc.querySelectorAll(".mixallup-detail-calculator .quick-select span");
  for (const span of spans) {
    const label = cleanText(span.textContent);
    if (label === "全選" || /^select all$/i.test(label)) {
      if (typeof span.click === "function") {
        span.click();
        return true;
      }
    }
  }
  return false;
}

export function readMixAllUpDetailState(doc) {
  if (!doc || typeof doc.querySelector !== "function") {
    return {
      isDetail: false,
      totalMatches: 0,
      selectedMatches: 0,
      formula: "",
      canAdd: false,
      summaryText: "",
    };
  }
  const detailSec = doc.querySelector("section.MIXALLUP_DETAIL");
  if (!detailSec) {
    return {
      isDetail: false,
      totalMatches: 0,
      selectedMatches: 0,
      formula: "",
      canAdd: false,
      summaryText: "",
    };
  }

  const totalMatches = doc.querySelectorAll(".mixallup-detail-calculator .matches .match").length;
  const selectedMatches = doc.querySelectorAll(
    ".mixallup-detail-calculator .matches .match-tick.selected"
  ).length;
  const formulaNode = doc.querySelector("#ddAllupFormula");
  const formula = cleanText(formulaNode ? formulaNode.textContent : "").toUpperCase();
  const addBtn = doc.querySelector(".allup-cal-panel-set .AddToSlip");
  const canAdd = Boolean(
    addBtn &&
      !addBtn.disabled &&
      !/\bdisabled\b/i.test(String(addBtn.className || ""))
  );

  let summaryText = "";
  if (selectedMatches === 0) {
    summaryText = `已選 0/${totalMatches || 2} 場（請先揀心水）`;
  } else if (selectedMatches === 1) {
    summaryText = `已選 1/${totalMatches || 2} 場（再選 1 場即可過關）`;
  } else {
    summaryText = formula
      ? `過關 ${formula} · 已選 ${selectedMatches}/${totalMatches || selectedMatches} 場`
      : `已選 ${selectedMatches}/${totalMatches || selectedMatches} 場`;
  }

  return {
    isDetail: true,
    totalMatches,
    selectedMatches,
    formula,
    canAdd,
    summaryText,
  };
}

export function readBetslipSummary(doc) {
  if (!doc || typeof doc.querySelector !== "function") {
    return {
      betCount: 0,
      totalAmount: "0",
      pendingChecks: 0,
      canAddToSlip: false,
      needsLogin: false,
    };
  }

  const countNode = doc.querySelector('[data-testid="bet_totalNumberOfBets_value"]');
  const amountNode = doc.querySelector('[data-testid="bet_totalAmount_value"]');
  const parsedCount = parseInt(cleanText(countNode ? countNode.textContent : "0").replace(/[^\d]/g, ""), 10);
  const betCount = Number.isFinite(parsedCount) ? parsedCount : 0;

  const rawAmount = cleanText(amountNode ? amountNode.textContent : "0");
  const totalAmount = rawAmount || "0";

  const mixDetail = readMixAllUpDetailState(doc);
  let pendingChecks = 0;
  let canAddToSlip = false;

  if (mixDetail.isDetail) {
    pendingChecks = mixDetail.selectedMatches;
    canAddToSlip = mixDetail.canAdd;
  } else {
    const checkedInputs = doc.querySelectorAll(
      'input[id^="fb_"]:checked, input[id^="wpleg_"]:checked'
    );
    pendingChecks = checkedInputs ? checkedInputs.length : 0;

    const mobileAddBtn = doc.querySelector('[data-testid="addToBetslip_button"]');
    const m6AddBtn = doc.querySelector("button#Add_to_Slip");
    if (mobileAddBtn) {
      canAddToSlip =
        !mobileAddBtn.disabled && !/\bdisabled\b/i.test(String(mobileAddBtn.className || ""));
    } else if (m6AddBtn) {
      canAddToSlip = !m6AddBtn.disabled;
    } else {
      const addToSlipBtn = doc.querySelector(".AddToSlip");
      canAddToSlip = Boolean(
        addToSlipBtn &&
          !addToSlipBtn.disabled &&
          !/\bdisabled\b/i.test(String(addToSlipBtn.className || ""))
      );
    }
  }

  // Presence check ONLY: strictly NEVER read .value of account or password inputs
  const loginField = doc.querySelector("#login-account-input, #login-password-input");
  const needsLogin = Boolean(loginField);

  return {
    betCount,
    totalAmount,
    pendingChecks,
    canAddToSlip,
    needsLogin,
  };
}

export function readNoticeText(doc) {
  if (!doc || typeof doc.querySelector !== "function") return "";
  const notice = doc.querySelector("div.important-notice");
  if (!notice) return "";
  const text = cleanText(notice.textContent).replace(/\s*詳情\s*$/u, "");
  return text.slice(0, 140);
}

export function readCurrentLanguage(doc, pathname = "/") {
  if (doc && typeof doc.querySelector === "function") {
    const langBtn = doc.querySelector(".topMenuLang");
    const txt = cleanText(langBtn ? langBtn.textContent : "").toLowerCase();
    // Toggle button shows the OTHER language; if button says "eng", page is currently "ch"
    if (txt === "eng" || txt === "en") return "ch";
    if (txt === "繁" || txt === "中" || txt === "中文") return "en";
  }
  return String(pathname).toLowerCase().startsWith("/en") ? "en" : "ch";
}

export function triggerNativeSelector(doc, selector) {
  if (!selector || typeof selector !== "string") {
    throw new Error("Empty selector");
  }
  if (FORBIDDEN_CLICK_PATTERN.test(selector)) {
    throw new Error(`Blocked unsafe selector: ${selector}`);
  }
  if (!doc || typeof doc.querySelector !== "function") return false;
  const target = doc.querySelector(selector);
  if (!target) return false;
  if (target.id && FORBIDDEN_CLICK_PATTERN.test(target.id)) {
    throw new Error(`Blocked unsafe target id: ${target.id}`);
  }
  const testId = target.getAttribute ? target.getAttribute("data-testid") || "" : "";
  if (testId && FORBIDDEN_CLICK_PATTERN.test(testId)) {
    throw new Error(`Blocked unsafe target data-testid: ${testId}`);
  }
  if (typeof target.click === "function") {
    target.click();
    return true;
  }
  return false;
}

export function triggerNativeTab(doc, vertical, lang = "ch") {
  const selectorMap = {
    football: "#secMenuInt_Football, a.product-tab.Int_Football",
    racing: "#secMenuInt_Racing, a.product-tab.Int_Racing",
    marksix: "#secMenuInt_MarkSix, a.product-tab.Int_MarkSix",
  };
  const selector = selectorMap[vertical];
  if (selector && doc && typeof doc.querySelector === "function") {
    const el = doc.querySelector(selector);
    if (el && typeof el.click === "function") {
      el.click();
      return true;
    }
  }
  const safeLang = lang === "en" ? "en" : "ch";
  const hrefMap = {
    football: `/${safeLang}/football/home`,
    racing: `/${safeLang}/racing/home`,
    marksix: `/${safeLang}/marksix`,
  };
  if (hrefMap[vertical] && typeof location !== "undefined") {
    location.href = hrefMap[vertical];
    return true;
  }
  return false;
}

export function applyClientFilter(doc, { vertical = "football", query = "", inplayOnly = false } = {}) {
  if (!doc || typeof doc.querySelectorAll !== "function") {
    return { total: 0, visible: 0 };
  }
  const normalizedQuery = cleanText(query).toLowerCase();

  let selector = ".match-row-container, .match-row-m";
  if (vertical === "racing") {
    selector = "tr.rc-odds-row";
  } else if (vertical === "marksix") {
    return { total: 0, visible: 0 };
  }

  const rows = doc.querySelectorAll(selector);
  // Avoid double-counting if a .match-row-container wraps a .match-row-m
  const uniqueRows = [];
  for (const row of rows) {
    if (row.closest && row.parentElement && row.parentElement.closest(".match-row-container")) {
      continue;
    }
    uniqueRows.push(row);
  }
  let total = 0;
  let visible = 0;

  for (const row of uniqueRows) {
    total += 1;
    let show = true;

    if (normalizedQuery) {
      const haystack = cleanText(row.textContent).toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        show = false;
      }
    }

    if (show && inplayOnly && vertical === "football") {
      const clock = row.querySelector ? row.querySelector(".inplay-clock-con") : null;
      const clockText = cleanText(clock ? clock.textContent : "");
      if (!clockText) {
        show = false;
      }
    }

    if (show) {
      if (row.removeAttribute) row.removeAttribute("data-hkjc-filter-hidden");
      visible += 1;
    } else if (row.setAttribute) {
      row.setAttribute("data-hkjc-filter-hidden", "true");
    }
  }

  return { total, visible };
}

export function clearClientFilter(doc) {
  if (!doc || typeof doc.querySelectorAll !== "function") return;
  const hiddenRows = doc.querySelectorAll("[data-hkjc-filter-hidden]");
  for (const row of hiddenRows) {
    row.removeAttribute("data-hkjc-filter-hidden");
  }
}

export function readLastUpdateText(doc) {
  if (!doc || typeof doc.querySelector !== "function") return "";
  const node = doc.querySelector('[data-testid="lastUpdate_text"], .fb-refresh-time');
  return node ? cleanText(node.textContent) : "";
}

function parseOddsFromText(text) {
  const m = String(text || "").match(/@\s*(\d+(?:\.\d+)?)/);
  if (m) return parseFloat(m[1]);
  const nums = String(text || "").match(/\b\d+\.\d{2}\b/g);
  return nums && nums.length > 0 ? parseFloat(nums[nums.length - 1]) : NaN;
}

function extractFrontId(text, fallback = "") {
  const m = String(text || "").match(/\bFB\d{4}\b/i);
  if (m) return m[0].toUpperCase();
  const fm = String(fallback || "").match(/FB\d{4}/i);
  return fm ? fm[0].toUpperCase() : "";
}

export function triggerRealAddToSlip(doc) {
  if (!doc || typeof doc.querySelector !== "function") return false;

  // 0. Inside MIXALLUP_DETAIL: ONLY commit via .allup-cal-panel-set .AddToSlip
  const detailSec = doc.querySelector("section.MIXALLUP_DETAIL");
  if (detailSec) {
    const mixAddBtn = doc.querySelector(".allup-cal-panel-set .AddToSlip");
    if (
      mixAddBtn &&
      !mixAddBtn.disabled &&
      !/\bdisabled\b/i.test(String(mixAddBtn.className || "")) &&
      typeof mixAddBtn.click === "function"
    ) {
      mixAddBtn.click();
      return true;
    }
    return false;
  }

  // 1. Real mobile Football / Racing button (avoids hidden desktop 0x0 .fb-bottom-betslip add_button_2)
  const mobileBtn = doc.querySelector('[data-testid="addToBetslip_button"]');
  if (mobileBtn && !mobileBtn.disabled && !/\bdisabled\b/i.test(String(mobileBtn.className || ""))) {
    if (typeof mobileBtn.click === "function") {
      mobileBtn.click();
      return true;
    }
  }

  // 2. Mark Six native button
  const m6Btn = doc.querySelector("button#Add_to_Slip");
  if (m6Btn && !m6Btn.disabled && typeof m6Btn.click === "function") {
    m6Btn.click();
    return true;
  }

  // 3. Fallback: scan .AddToSlip skipping hidden desktop .fb-bottom-betslip
  if (typeof doc.querySelectorAll === "function") {
    const all = doc.querySelectorAll(".AddToSlip");
    for (const el of all) {
      if (el.closest && el.closest(".fb-bottom-betslip")) continue;
      if (el.disabled || /\bdisabled\b/i.test(String(el.className || ""))) continue;
      if (typeof el.click === "function") {
        el.click();
        return true;
      }
    }
  }

  return false;
}

export function readBetslipLegs(doc) {
  if (!doc || typeof doc.querySelectorAll !== "function") return [];
  const legs = [];
  const seen = new Set();

  // 1. Primary source: real Football single-bet lines inside native #betslip-panel
  //    (ONLY lines that have an _AllUp_box checkbox, skipping already-built 過關 summary lines)
  const slipRows = doc.querySelectorAll("#betslip-panel .fb-bet-line, #betslip-panel .bet-line");
  for (const row of slipRows) {
    const raw = cleanText(row.textContent);
    if (!raw) continue;

    const allUpBox = row.querySelector ? row.querySelector('input[data-testid$="_AllUp_box"]') : null;
    const isRealSingleFb = Boolean(allUpBox) || /\bfb-bet-line\b/i.test(String(row.className || ""));
    if (!isRealSingleFb) continue;
    // Skip summary ticket lines like "過關 3x1" or "過關 3x4" that have no _AllUp_box
    if (!allUpBox && /^過關\s+\d+x\d+/i.test(raw)) continue;

    const frontIdNode = row.querySelector
      ? row.querySelector('[data-testid^="bet_"][data-testid$="_frontID"], .title')
      : null;
    const frontIdText = cleanText(frontIdNode ? frontIdNode.textContent : "");
    const frontId = extractFrontId(frontIdText || raw, row.id || "");

    const poolNode = row.querySelector ? row.querySelector(".collapse-betline .title-text") : null;
    const oddsNode = row.querySelector ? row.querySelector(".collapse-betline .odds-value") : null;
    const contentNode = row.querySelector ? row.querySelector(".content") : null;

    const poolText = cleanText(poolNode ? poolNode.textContent : "");
    const oddsVal = oddsNode
      ? parseFloat(cleanText(oddsNode.textContent))
      : parseOddsFromText(contentNode ? contentNode.textContent : raw);
    if (!Number.isFinite(oddsVal) || oddsVal <= 0) continue;

    const allUpBoxTestId = allUpBox && allUpBox.getAttribute ? allUpBox.getAttribute("data-testid") || "" : "";
    const dedupKey = allUpBoxTestId || `${frontId || raw}:${oddsVal}`;
    if (seen.has(dedupKey)) continue;
    seen.add(dedupKey);

    const marketPart = frontIdText
      .replace(/^\s*FB\d{4}\s*\|\s*/i, "")
      .replace(/\bFB\d{4}\b/i, "")
      .trim();
    const contentText = cleanText(contentNode ? contentNode.textContent : "");
    const matchLabel =
      (contentText.match(/[^\s]+\s*對\s*[^\s]+/) || [
        frontId ? `${frontId} 足球賽事` : marketPart || "足球賽事",
      ])[0];
    const selection = poolText ? `${poolText} @ ${oddsVal.toFixed(2)}` : `@ ${oddsVal.toFixed(2)}`;

    legs.push({
      key: dedupKey,
      frontId,
      allUpBoxTestId,
      title: matchLabel,
      market: marketPart || "主客和",
      selection,
      odds: oddsVal,
      checked: true,
      source: allUpBoxTestId ? "betslip-native" : "betslip",
    });
  }

  if (legs.length > 0) return legs;

  // 2. Secondary source: currently ticked Football odds boxes on the main/detail page
  const checkedBoxes = doc.querySelectorAll('input[id^="fb_"]:checked');
  for (const cb of checkedBoxes) {
    const grid = cb.closest ? cb.closest(".oddsCheckboxGrid") : null;
    const row = cb.closest ? cb.closest(".match-row-m, .match-row") : null;
    if (!grid || !row) continue;
    const rawGrid = cleanText(grid.textContent);
    const oddsNum = parseOddsFromText(rawGrid);
    if (!Number.isFinite(oddsNum) || oddsNum <= 0) continue;

    const rowText = cleanText(row.textContent);
    const frontId = extractFrontId(rowText, row.id || grid.id || "");
    const teamSpans = row.querySelectorAll
      ? Array.from(row.querySelectorAll(".team span, [data-testid$='_homeTeam'], [data-testid$='_awayTeam']"))
          .map((s) => cleanText(s.textContent))
          .filter(Boolean)
      : [];
    const title = teamSpans.length >= 2 ? `${teamSpans[0]} 對 ${teamSpans[1]}` : frontId || "足球賽事";

    let pick = `@ ${oddsNum.toFixed(2)}`;
    if (/_H\b|_H_/i.test(cb.id || grid.id || "")) pick = `主 @ ${oddsNum.toFixed(2)}`;
    else if (/_D\b|_D_/i.test(cb.id || grid.id || "")) pick = `和 @ ${oddsNum.toFixed(2)}`;
    else if (/_A\b|_A_/i.test(cb.id || grid.id || "")) pick = `客 @ ${oddsNum.toFixed(2)}`;

    const dedupKey = `${frontId || title}:${cb.id || oddsNum}`;
    if (seen.has(dedupKey)) continue;
    seen.add(dedupKey);

    legs.push({
      key: dedupKey,
      frontId,
      allUpBoxTestId: "",
      title,
      market: "主客和",
      selection: pick,
      odds: oddsNum,
      checked: true,
      source: "page",
    });
  }

  return legs;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function applyNativeBetslipAllUp(
  doc,
  { allUpBoxTestIds = [], formula = "", unitStake = 10, removeSingles = true, delayMs = 180 } = {}
) {
  if (!doc || typeof doc.querySelectorAll !== "function") {
    return { ok: false, reason: "no_document" };
  }
  const wantedIds = Array.from(new Set(allUpBoxTestIds.filter(Boolean)));
  const wanted = new Set(wantedIds);
  if (wanted.size < 2) {
    return { ok: false, reason: "need_two_legs" };
  }

  // Step 1: Sync native _AllUp_box checkboxes inside #betslip-panel
  const boxes = doc.querySelectorAll('#betslip-panel input[data-testid$="_AllUp_box"]');
  let ticked = 0;
  for (const box of boxes) {
    const tid = box.getAttribute ? box.getAttribute("data-testid") || "" : "";
    const shouldCheck = wanted.has(tid);
    if (Boolean(box.checked) !== shouldCheck && !box.disabled && typeof box.click === "function") {
      box.click();
    }
    if (shouldCheck) ticked += 1;
  }
  if (ticked < 2) {
    return { ok: false, reason: "boxes_not_found" };
  }

  if (delayMs > 0) await sleep(delayMs);

  // Step 2: Open native #panelAllupFormula dropdown and choose exact formula (e.g. "3x4")
  const formulaBtn = doc.querySelector("#panelAllupFormula");
  let appliedFormula = String(formula || "").toLowerCase();
  if (formulaBtn && typeof formulaBtn.click === "function" && appliedFormula) {
    formulaBtn.click();
    if (delayMs > 0) await sleep(Math.min(delayMs, 160));
    const menu = doc.querySelector(".allup-container .dropdown-menu");
    if (menu && typeof menu.querySelectorAll === "function") {
      const items = menu.querySelectorAll("a.dropdown-item, a, button");
      for (const item of items) {
        if (cleanText(item.textContent).toLowerCase() === appliedFormula) {
          if (typeof item.click === "function") item.click();
          break;
        }
      }
    }
    if (delayMs > 0) await sleep(Math.min(delayMs, 140));
  }

  // Step 3: Update React-controlled unit stake input cleanly
  const stakeNum = Math.max(1, parseInt(String(unitStake || "10"), 10) || 10);
  const stakeInput = doc.querySelector(".allup-container input.OfInnerInput");
  if (stakeInput) {
    const proto = typeof HTMLInputElement !== "undefined" ? HTMLInputElement.prototype : null;
    const setter = proto ? Object.getOwnPropertyDescriptor(proto, "value")?.set : null;
    if (setter) {
      setter.call(stakeInput, String(stakeNum));
    } else {
      stakeInput.value = String(stakeNum);
    }
    if (typeof stakeInput.dispatchEvent === "function" && typeof Event !== "undefined") {
      stakeInput.dispatchEvent(new Event("input", { bubbles: true }));
      stakeInput.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (delayMs > 0) await sleep(Math.min(delayMs, 140));
  }

  // Record existing All-Up ticket count BEFORE adding so we only remove singles after confirmation
  const alupBefore = doc.querySelectorAll('#betslip-panel [data-testid="bet_alup_title"]').length;

  // Step 4: Click native .alupSend ("添加到投注區" — strictly adds draft ticket; NEVER clicks bet_placeBet_button)
  const alupSend = doc.querySelector(".allup-add-container .alupSend");
  if (!alupSend || typeof alupSend.click !== "function") {
    return { ok: false, reason: "alup_send_not_found" };
  }
  alupSend.click();

  if (delayMs > 0) await sleep(Math.max(delayMs, 350));

  // Step 5: Verify new All-Up ticket appeared, then sequentially remove merged single-bet lines
  const alupAfter = doc.querySelectorAll('#betslip-panel [data-testid="bet_alup_title"]').length;
  let removedSingles = 0;

  if (removeSingles && alupAfter > alupBefore) {
    for (const tid of wantedIds) {
      const currentRows = doc.querySelectorAll("#betslip-panel .bet-line");
      let targetRow = null;
      for (const row of currentRows) {
        const box = row.querySelector ? row.querySelector('input[data-testid$="_AllUp_box"]') : null;
        const rowTid = box && box.getAttribute ? box.getAttribute("data-testid") || "" : "";
        if (rowTid === tid) {
          targetRow = row;
          break;
        }
      }
      if (!targetRow) continue;
      const delBtn = targetRow.querySelector
        ? targetRow.querySelector(".title .switch-btn-icon, .title .open-btn-icon")
        : null;
      if (delBtn && typeof delBtn.click === "function") {
        delBtn.click();
        removedSingles += 1;
        if (delayMs > 0) await sleep(180);
      }
    }
  }

  return {
    ok: true,
    appliedFormula: appliedFormula.toUpperCase(),
    appliedStake: stakeNum,
    ticked,
    removedSingles,
    alupCreated: alupAfter > alupBefore,
  };
}

export const PENDING_ALLUP_KEY = "hkjc_pending_allup_v2";
const PENDING_ALLUP_TTL_MS = 90 * 1000;

export function savePendingAllUp({ frontIds = [], formula = "", unitStake = 0 } = {}) {
  try {
    if (typeof sessionStorage === "undefined") return false;
    const ids = Array.from(new Set(frontIds.filter(Boolean).map((s) => String(s).toUpperCase())));
    if (ids.length === 0) return false;
    const payload = {
      frontIds: ids,
      formula: String(formula || ""),
      unitStake: Number(unitStake) || 0,
      savedAt: Date.now(),
    };
    sessionStorage.setItem(PENDING_ALLUP_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function consumePendingAllUp() {
  try {
    if (typeof sessionStorage === "undefined") return null;
    const raw = sessionStorage.getItem(PENDING_ALLUP_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(PENDING_ALLUP_KEY);
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.frontIds) || parsed.frontIds.length === 0) {
      return null;
    }
    if (Date.now() - Number(parsed.savedAt || 0) > PENDING_ALLUP_TTL_MS) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function applyPendingMixAllUp(doc, pending) {
  if (!doc || !pending || !Array.isArray(pending.frontIds)) {
    return { matched: 0, total: 0 };
  }
  const ids = pending.frontIds.map((s) => String(s).toUpperCase()).filter(Boolean);
  let matched = 0;

  for (const fid of ids) {
    const cb =
      doc.querySelector(`input[data-testid="${fid}_box"]`) ||
      doc.querySelector(`#MIXALLUP_${fid} input[type="checkbox"]`);
    if (!cb) continue;
    matched += 1;
    if (!cb.checked && !cb.disabled && typeof cb.click === "function") {
      cb.click();
    }
  }

  return { matched, total: ids.length };
}
