export const HKJC_SETTINGS_KEY = "hkjc_app_mode_settings_v1";

export const HKJC_DEFAULT_SETTINGS = {
  mode: "auto",
  compactCards: false,
  showNoticePill: true,
};

export function getExtensionApi() {
  if (typeof globalThis !== "undefined") {
    if (globalThis.browser && globalThis.browser.storage) {
      return globalThis.browser;
    }
    if (globalThis.chrome && globalThis.chrome.storage) {
      return globalThis.chrome;
    }
  }
  return null;
}

export function normalizeSettings(raw) {
  const source = raw && typeof raw === "object" ? raw : {};
  const mode =
    source.mode === "always" || source.mode === "off" || source.mode === "auto"
      ? source.mode
      : HKJC_DEFAULT_SETTINGS.mode;
  return {
    mode,
    compactCards: Boolean(source.compactCards),
    showNoticePill:
      typeof source.showNoticePill === "boolean"
        ? source.showNoticePill
        : HKJC_DEFAULT_SETTINGS.showNoticePill,
  };
}

export function readSettingsSyncFallback() {
  try {
    if (typeof localStorage === "undefined") return { ...HKJC_DEFAULT_SETTINGS };
    const text = localStorage.getItem(HKJC_SETTINGS_KEY);
    if (!text) return { ...HKJC_DEFAULT_SETTINGS };
    return normalizeSettings(JSON.parse(text));
  } catch {
    return { ...HKJC_DEFAULT_SETTINGS };
  }
}

export function writeSettingsSyncFallback(settings) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(HKJC_SETTINGS_KEY, JSON.stringify(settings));
    }
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export async function loadSettings() {
  const api = getExtensionApi();
  if (api && api.storage && api.storage.local) {
    try {
      const result = await new Promise((resolve) => {
        const maybePromise = api.storage.local.get(HKJC_SETTINGS_KEY, (data) => {
          resolve(data || {});
        });
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise.then((data) => resolve(data || {})).catch(() => resolve({}));
        }
      });
      if (result && result[HKJC_SETTINGS_KEY]) {
        const normalized = normalizeSettings(result[HKJC_SETTINGS_KEY]);
        writeSettingsSyncFallback(normalized);
        return normalized;
      }
    } catch {
      // Fallback to localStorage below
    }
  }
  return readSettingsSyncFallback();
}

export async function saveSettings(patch) {
  const current = await loadSettings();
  const next = normalizeSettings({ ...current, ...(patch || {}) });
  writeSettingsSyncFallback(next);

  const api = getExtensionApi();
  if (api && api.storage && api.storage.local) {
    try {
      await new Promise((resolve) => {
        const payload = { [HKJC_SETTINGS_KEY]: next };
        const maybePromise = api.storage.local.set(payload, () => resolve());
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise.then(() => resolve()).catch(() => resolve());
        }
      });
    } catch {
      // localStorage fallback already updated
    }
  }
  return next;
}
