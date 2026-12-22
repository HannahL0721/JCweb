(function () {
  "use strict";

  const SETTINGS_KEY = "hkjc_app_mode_settings_v1";
  const DEFAULT_SETTINGS = { mode: "auto", compactCards: false, showNoticePill: true };
  const api =
    typeof globalThis.browser !== "undefined" && globalThis.browser.storage
      ? globalThis.browser
      : typeof globalThis.chrome !== "undefined"
        ? globalThis.chrome
        : null;

  const statusLabel = document.getElementById("statusLabel");
  const toggleCompact = document.getElementById("toggleCompact");
  const modeButtons = Array.from(document.querySelectorAll("[data-mode]"));
  const shortcutButtons = Array.from(document.querySelectorAll("[data-vertical]"));

  function normalize(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const mode =
      src.mode === "always" || src.mode === "off" || src.mode === "auto"
        ? src.mode
        : DEFAULT_SETTINGS.mode;
    return {
      mode,
      compactCards: Boolean(src.compactCards),
      showNoticePill:
        typeof src.showNoticePill === "boolean" ? src.showNoticePill : true,
    };
  }

  function render(settings, statusText) {
    for (const btn of modeButtons) {
      btn.classList.toggle("active", btn.getAttribute("data-mode") === settings.mode);
    }
    toggleCompact.checked = Boolean(settings.compactCards);
    if (statusText) {
      statusLabel.textContent = statusText;
    }
  }

  async function readStored() {
    if (!api || !api.storage || !api.storage.local) return { ...DEFAULT_SETTINGS };
    try {
      const data = await new Promise((resolve) => {
        const maybe = api.storage.local.get(SETTINGS_KEY, (res) => resolve(res || {}));
        if (maybe && typeof maybe.then === "function") {
          maybe.then((res) => resolve(res || {})).catch(() => resolve({}));
        }
      });
      return normalize(data ? data[SETTINGS_KEY] : null);
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  async function writeStored(next) {
    if (!api || !api.storage || !api.storage.local) return;
    try {
      await new Promise((resolve) => {
        const maybe = api.storage.local.set({ [SETTINGS_KEY]: next }, () => resolve());
        if (maybe && typeof maybe.then === "function") {
          maybe.then(() => resolve()).catch(() => resolve());
        }
      });
    } catch {
      // Ignore storage error
    }
  }

  async function getActiveHkjcTab() {
    if (!api || !api.tabs || !api.tabs.query) return null;
    try {
      const tabs = await new Promise((resolve) => {
        const maybe = api.tabs.query({ active: true, currentWindow: true }, (res) =>
          resolve(res || [])
        );
        if (maybe && typeof maybe.then === "function") {
          maybe.then((res) => resolve(res || [])).catch(() => resolve([]));
        }
      });
      const tab = tabs && tabs[0];
      if (!tab || !tab.url || !tab.url.startsWith("https://bet.hkjc.com/")) return null;
      return tab;
    } catch {
      return null;
    }
  }

  async function sendToTab(tabId, msg) {
    if (!api || !api.tabs || !api.tabs.sendMessage) return null;
    try {
      return await new Promise((resolve) => {
        const maybe = api.tabs.sendMessage(tabId, msg, (res) => resolve(res || null));
        if (maybe && typeof maybe.then === "function") {
          maybe.then((res) => resolve(res || null)).catch(() => resolve(null));
        }
      });
    } catch {
      return null;
    }
  }

  async function applyPatch(patch) {
    const current = await readStored();
    const next = normalize({ ...current, ...patch });
    await writeStored(next);
    render(next);

    const tab = await getActiveHkjcTab();
    if (tab && tab.id != null) {
      const resp = await sendToTab(tab.id, { type: "SET_SETTINGS", patch });
      if (resp && resp.ok) {
        render(next, resp.enabled ? "已於當前頁面啟用 App 模式" : "目前顯示原版網頁");
      }
    }
  }

  for (const btn of modeButtons) {
    btn.addEventListener("click", () => {
      applyPatch({ mode: btn.getAttribute("data-mode") });
    });
  }

  toggleCompact.addEventListener("change", () => {
    applyPatch({ compactCards: toggleCompact.checked });
  });

  for (const btn of shortcutButtons) {
    btn.addEventListener("click", async () => {
      const vertical = btn.getAttribute("data-vertical");
      const tab = await getActiveHkjcTab();
      if (tab && tab.id != null) {
        await sendToTab(tab.id, { type: "NAVIGATE_VERTICAL", vertical });
        window.close();
        return;
      }
      const urls = {
        football: "https://bet.hkjc.com/ch/football/home",
        racing: "https://bet.hkjc.com/ch/racing/home",
        marksix: "https://bet.hkjc.com/ch/marksix",
      };
      if (api && api.tabs && api.tabs.create && urls[vertical]) {
        api.tabs.create({ url: urls[vertical] });
        window.close();
      }
    });
  }

  (async () => {
    const settings = await readStored();
    render(settings);
    const tab = await getActiveHkjcTab();
    if (tab && tab.id != null) {
      const state = await sendToTab(tab.id, { type: "GET_STATE" });
      if (state && state.ok) {
        render(
          normalize(state.settings || settings),
          state.enabled ? "已於當前頁面啟用 App 模式" : "目前顯示原版網頁"
        );
        return;
      }
    }
    statusLabel.textContent = "打開 bet.hkjc.com 自動套用";
  })();
})();
