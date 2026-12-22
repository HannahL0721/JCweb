import { parseHkjcRoute, shouldEnableAppMode } from "../shared/routes.js";
import {
  getExtensionApi,
  loadSettings,
  readSettingsSyncFallback,
  saveSettings,
} from "../shared/storage.js";
import {
  applyClientFilter,
  applyNativeBetslipAllUp,
  applyPendingMixAllUp,
  autoSelectAllMixAllUpPools,
  clearClientFilter,
  consumePendingAllUp,
  readBetslipLegs,
  readBetslipSummary,
  readCurrentLanguage,
  readLastUpdateText,
  readLeftMenuItems,
  readMixAllUpDetailState,
  readNoticeText,
  readTopSubMenuItems,
  savePendingAllUp,
  triggerNativeSelector,
  triggerNativeTab,
  triggerRealAddToSlip,
} from "../shared/dom-bridge.js";
import { createAppShell } from "./shell-ui.js";

const HKJC_SHELL_TAG = "hkjc-app-shell";

function ensureMobileViewport() {
  if (!document.head) return;
  let meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "viewport");
    document.head.appendChild(meta);
  }
  const current = meta.getAttribute("content") || "";
  if (!current.includes("viewport-fit=cover")) {
    meta.setAttribute(
      "content",
      "width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover"
    );
  }
}

function isCoarsePointer() {
  try {
    return Boolean(
      typeof window.matchMedia === "function" &&
        window.matchMedia("(pointer: coarse)").matches
    );
  } catch {
    return false;
  }
}

function initHkjcAppMode() {
  if (window.__HKJC_APP_MODE_INITIALIZED__) return;
  window.__HKJC_APP_MODE_INITIALIZED__ = true;

  let settings = readSettingsSyncFallback();
  let betslipOpen = false;
  let filterState = { query: "", inplayOnly: false };
  let lastFilterStats = { total: 0, visible: 0 };
  let lastPathname = location.pathname;
  let lastResetScrollPath = "";
  let pendingMixAllUp = null;
  let allUpBannerMsg = "";
  let pendingApplied = false;
  let mixAllPoolsAutoSelected = false;
  let syncTimer = null;
  let shell = null;

  // Counter HKJC Racing mobile page's auto window.scrollTo(0, 48) (which assumes its 48px header)
  function resetRacingAutoScroll(route) {
    if (route.vertical !== "racing") return;
    if (lastResetScrollPath === route.pathname) return;
    lastResetScrollPath = route.pathname;
    const undo = () => {
      if (window.scrollY > 0 && window.scrollY <= 80) {
        window.scrollTo(0, 0);
      }
    };
    undo();
    setTimeout(undo, 350);
    setTimeout(undo, 900);
  }

  function tryApplyPendingMixAllUp(route) {
    if (!route.isMixAllUp) return;
    if (!pendingMixAllUp) {
      pendingMixAllUp = consumePendingAllUp();
      pendingApplied = false;
    }
    if (!pendingMixAllUp || pendingApplied) return;
    const result = applyPendingMixAllUp(document, pendingMixAllUp);
    if (result.matched > 0) {
      pendingApplied = true;
      const meta = [
        pendingMixAllUp.formula || "",
        pendingMixAllUp.unitStake > 0 ? `每注 $${pendingMixAllUp.unitStake}` : "",
      ]
        .filter(Boolean)
        .join(" · ");
      allUpBannerMsg = meta
        ? `已自動勾選 ${result.matched}/${result.total} 場（${meta}）`
        : `已自動勾選 ${result.matched}/${result.total} 場`;
    }
  }

  function computeEnabled() {
    return shouldEnableAppMode({
      mode: settings.mode,
      viewportWidth: window.innerWidth,
      isCoarsePointer: isCoarsePointer(),
      userAgent: navigator.userAgent,
    });
  }

  function applyRootAttributes(enabled, route) {
    const html = document.documentElement;
    if (!html) return false;
    html.setAttribute("data-hkjc-app-mode", enabled ? "on" : "off");
    html.setAttribute("data-hkjc-vertical", route.vertical);
    html.setAttribute("data-hkjc-match-detail", route.isMatchDetail ? "true" : "false");
    html.setAttribute("data-hkjc-compact", settings.compactCards ? "on" : "off");
    const desktopFrame = enabled && window.innerWidth > 560;
    html.setAttribute("data-hkjc-desktop-frame", desktopFrame ? "on" : "off");
    html.setAttribute("data-hkjc-betslip-open", enabled && betslipOpen ? "true" : "false");
    return desktopFrame;
  }

  function syncUI() {
    const route = parseHkjcRoute(location.pathname);
    const enabled = computeEnabled();
    if (enabled) {
      ensureMobileViewport();
      resetRacingAutoScroll(route);
      tryApplyPendingMixAllUp(route);
    }
    const desktopFrame = applyRootAttributes(enabled, route);

    if (enabled && (filterState.query || filterState.inplayOnly)) {
      lastFilterStats = applyClientFilter(document, {
        vertical: route.vertical,
        query: filterState.query,
        inplayOnly: filterState.inplayOnly,
      });
    } else {
      clearClientFilter(document);
      lastFilterStats = { total: 0, visible: 0 };
    }

    const mixDetail = enabled ? readMixAllUpDetailState(document) : { isDetail: false };
    if (mixDetail.isDetail) {
      if (!mixAllPoolsAutoSelected) {
        const clicked = autoSelectAllMixAllUpPools(document);
        if (clicked) {
          mixAllPoolsAutoSelected = true;
          document.documentElement.setAttribute("data-hkjc-mixallup-all", "true");
        }
      }
    } else {
      mixAllPoolsAutoSelected = false;
      document.documentElement.removeAttribute("data-hkjc-mixallup-all");
    }

    if (!shell) return;
    const allUpLegs = enabled && route.vertical === "football" ? readBetslipLegs(document) : [];
    shell.update({
      enabled,
      desktopFrame,
      betslipOpen: enabled && betslipOpen,
      route,
      leftItems: enabled ? readLeftMenuItems(document, route.vertical, route.lang) : [],
      topItems: enabled ? readTopSubMenuItems(document) : [],
      betslip: enabled
        ? readBetslipSummary(document)
        : { betCount: 0, totalAmount: "0", pendingChecks: 0, canAddToSlip: false, needsLogin: false },
      noticeText: enabled ? readNoticeText(document) : "",
      filterStats: lastFilterStats,
      compactCards: settings.compactCards,
      lastUpdateText: enabled ? readLastUpdateText(document) : "",
      allUpLegCount: allUpLegs.length,
      allUpBannerMsg,
      mixDetail,
    });
  }

  function scheduleSync(delayMs = 90) {
    if (syncTimer) return;
    syncTimer = setTimeout(() => {
      syncTimer = null;
      if (location.pathname !== lastPathname) {
        lastPathname = location.pathname;
        filterState = { query: "", inplayOnly: false };
        allUpBannerMsg = "";
        pendingApplied = false;
        if (shell) shell.setSearchOpen(false);
        clearClientFilter(document);
      }
      syncUI();
    }, delayMs);
  }

  async function setMode(mode) {
    settings = await saveSettings({ mode });
    if (mode === "off") betslipOpen = false;
    syncUI();
  }

  async function toggleCompact() {
    settings = await saveSettings({ compactCards: !settings.compactCards });
    syncUI();
  }

  function setBetslipOpen(open) {
    betslipOpen = Boolean(open);
    if (betslipOpen) {
      // Ensure HKJC's native mobile betslip state is awakened if currently hidden
      const bs = document.querySelector("#betslip-container");
      const nativeTab = document.querySelector("#bottom-menu-Int_Betslip");
      if (bs && nativeTab && getComputedStyle(bs).display === "none") {
        try {
          nativeTab.click();
        } catch {
          // Safe fallback: CSS forces display: flex
        }
      }
    }
    syncUI();
  }

  function mountShell() {
    if (shell || !document.documentElement) return;
    if (document.querySelector(HKJC_SHELL_TAG)) return;

    shell = createAppShell({
      onNavigateTab: (vertical) => {
        const lang = readCurrentLanguage(document, location.pathname);
        triggerNativeTab(document, vertical, lang);
        scheduleSync(180);
      },
      onSelectMenu: (selector, href) => {
        if (selector) {
          try {
            triggerNativeSelector(document, selector);
          } catch {
            // Blocked unsafe selector
          }
        } else if (href && href.startsWith("/")) {
          location.href = href;
        }
        scheduleSync(180);
      },
      onToggleMode: (mode) => setMode(mode),
      onToggleBetslip: (open) => setBetslipOpen(open),
      onTriggerAddToSlip: () => {
        const mixState = readMixAllUpDetailState(document);
        const clicked = triggerRealAddToSlip(document);
        if (clicked) {
          // Match official HKJC 3-in-1 App Flows A & B: add picks -> auto-open Betslip sheet
          setTimeout(() => {
            setBetslipOpen(true);
          }, 300);
        } else if (!mixState.isDetail) {
          setBetslipOpen(true);
        }
        scheduleSync(160);
      },
      onBeforeOpenAllUp: async () => {
        const summary = readBetslipSummary(document);
        if (summary.pendingChecks > 0) {
          triggerRealAddToSlip(document);
          await new Promise((resolve) => setTimeout(resolve, 360));
        }
        setBetslipOpen(true);
        await new Promise((resolve) => setTimeout(resolve, 120));
      },
      onApplyNativeAllUp: async ({ allUpBoxTestIds, formula, unitStake, removeSingles }) => {
        setBetslipOpen(true);
        await new Promise((resolve) => setTimeout(resolve, 100));
        const res = await applyNativeBetslipAllUp(document, {
          allUpBoxTestIds,
          formula,
          unitStake,
          removeSingles: typeof removeSingles === "boolean" ? removeSingles : true,
        });
        scheduleSync(120);
        return res;
      },
      onToggleLanguage: () => {
        try {
          triggerNativeSelector(document, ".topMenuLang");
        } catch {
          // Ignore if unavailable
        }
        scheduleSync(250);
      },
      onFilterChange: (next) => {
        filterState = {
          query: String(next.query || ""),
          inplayOnly: Boolean(next.inplayOnly),
        };
        syncUI();
      },
      onBack: () => {
        if (window.history && window.history.length > 1) {
          window.history.back();
        } else {
          const lang = readCurrentLanguage(document, location.pathname);
          triggerNativeTab(document, "football", lang);
        }
        scheduleSync(160);
      },
      onToggleCompact: () => toggleCompact(),
      getAllUpLegs: () => readBetslipLegs(document),
      onStartMixAllUp: ({ frontIds, formula, unitStake }) => {
        const lang = readCurrentLanguage(document, location.pathname);
        savePendingAllUp({ frontIds, formula, unitStake });
        const targetUrl = `/${lang}/football/mixallup`;
        if (location.pathname === targetUrl) {
          pendingMixAllUp = consumePendingAllUp();
          pendingApplied = false;
          scheduleSync(60);
        } else {
          location.href = targetUrl;
        }
      },
      onClickMixAllUpNext: () => {
        const btns = document.querySelectorAll(".allup-next .btnNext");
        for (const b of btns) {
          if ((b.textContent || "").includes("下一步")) {
            b.click();
            allUpBannerMsg = "";
            scheduleSync(180);
            break;
          }
        }
      },
    });

    document.documentElement.appendChild(shell.host);
    syncUI();
  }

  // Enlarge odds pill touch zone without double-toggling native checkbox/links
  function handleExpandedOddsTap(ev) {
    if (document.documentElement.getAttribute("data-hkjc-app-mode") !== "on") return;
    const target = ev.target;
    if (!target || typeof target.closest !== "function") return;

    // Respect user manually clicking "清除" inside MIXALLUP_DETAIL pool selector
    if (target.closest(".mixallup-detail-calculator .quick-select span")) {
      const txt = (target.textContent || "").trim();
      if (txt === "清除" || /^clear$/i.test(txt)) {
        document.documentElement.removeAttribute("data-hkjc-mixallup-all");
      } else if (txt === "全選" || /^select all$/i.test(txt)) {
        document.documentElement.setAttribute("data-hkjc-mixallup-all", "true");
      }
      scheduleSync(80);
      return;
    }

    // Close our sheet wrapper when user taps HKJC's native inner X button
    if (target.closest(".loginCloseArea button")) {
      betslipOpen = false;
      scheduleSync(40);
      return;
    }

    if (target.closest('input[type="checkbox"], .checkbox-container, a')) {
      scheduleSync(80);
      return;
    }

    const fbGrid = target.closest(".oddsCheckboxGrid");
    if (fbGrid) {
      const cb = fbGrid.querySelector('input[type="checkbox"]');
      if (cb && !cb.disabled) {
        ev.preventDefault();
        ev.stopPropagation();
        cb.click();
        scheduleSync(80);
      }
      return;
    }

    const rcCell = target.closest("td.rc-odds");
    if (rcCell) {
      const cb = rcCell.querySelector('input[type="checkbox"]');
      if (cb && !cb.disabled) {
        ev.preventDefault();
        ev.stopPropagation();
        cb.click();
        scheduleSync(80);
      }
    }
  }

  function installHistoryHooks() {
    const origPush = history.pushState;
    const origReplace = history.replaceState;
    history.pushState = function (...args) {
      const res = origPush.apply(this, args);
      scheduleSync(60);
      return res;
    };
    history.replaceState = function (...args) {
      const res = origReplace.apply(this, args);
      scheduleSync(60);
      return res;
    };
    window.addEventListener("popstate", () => scheduleSync(60));
    window.addEventListener("resize", () => scheduleSync(80));
  }

  function installMessageListener() {
    const api = getExtensionApi();
    if (!api || !api.runtime || !api.runtime.onMessage) return;
    api.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (!msg || typeof msg !== "object") return false;
      if (msg.type === "GET_STATE") {
        sendResponse({
          ok: true,
          settings,
          enabled: computeEnabled(),
          route: parseHkjcRoute(location.pathname),
          betslip: readBetslipSummary(document),
        });
        return false;
      }
      if (msg.type === "SET_SETTINGS") {
        saveSettings(msg.patch || {}).then((next) => {
          settings = next;
          if (settings.mode === "off") betslipOpen = false;
          syncUI();
          sendResponse({ ok: true, settings, enabled: computeEnabled() });
        });
        return true;
      }
      if (msg.type === "OPEN_BETSLIP") {
        setBetslipOpen(Boolean(msg.open ?? true));
        sendResponse({ ok: true });
        return false;
      }
      if (msg.type === "NAVIGATE_VERTICAL") {
        const lang = readCurrentLanguage(document, location.pathname);
        triggerNativeTab(document, msg.vertical, lang);
        scheduleSync(180);
        sendResponse({ ok: true });
        return false;
      }
      return false;
    });
  }

  applyRootAttributes(computeEnabled(), parseHkjcRoute(location.pathname));
  installHistoryHooks();
  installMessageListener();
  document.addEventListener("click", handleExpandedOddsTap, true);

  loadSettings().then((loaded) => {
    settings = loaded;
    syncUI();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountShell, { once: true });
  } else {
    mountShell();
  }

  const observer = new MutationObserver(() => {
    if (!shell && document.documentElement) mountShell();
    scheduleSync(120);
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}

initHkjcAppMode();
