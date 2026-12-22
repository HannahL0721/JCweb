import { getThemeForVertical } from "../shared/routes.js";
import {
  calculateAllUp,
  formatHkDollar,
  getAvailableFormulas,
} from "../shared/allup-math.js";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const ICONS = {
  menu: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  search: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
  close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  football: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="12 7.5 15.8 10.3 14.3 14.7 9.7 14.7 8.2 10.3"/><path d="M12 3v4.5M15.8 10.3l4.7-1.3M14.3 14.7l2.9 4M9.7 14.7l-2.9 4M8.2 10.3L3.5 9"/></svg>`,
  parlay: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h10l3 5-3 5H4l3-5-3-5z"/><path d="M15 7h4l2 5-2 5h-4"/></svg>`,
  racing: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16M6 15l3-7 5-2 4 3-2 4h-3l-2 2M13 6l1-2"/><circle cx="15" cy="9" r="0.6" fill="currentColor"/></svg>`,
  marksix: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="10" r="5"/><circle cx="16.5" cy="14.5" r="4.5"/><path d="M9 7.8v4.4M7.2 10h3.6" stroke-linecap="round"/></svg>`,
  slip: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3.5"/></svg>`,
  telegram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#229ED9"/><path d="M16.9 7.6L6.4 11.7c-.7.3-.7.7-.1.9l2.7.8 6.2-3.9c.3-.2.6-.1.3.1l-5 4.5-.2 2.9c.3 0 .4-.1.6-.3l1.4-1.3 2.9 2.1c.5.3.9.1 1-.5l1.8-8.5c.2-.7-.3-1.1-.8-.9z" fill="#ffffff"/></svg>`,
  back: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`,
  chevDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
};

function buildShadowStyles() {
  return `
    :host {
      all: initial;
      font-family: "Noto Sans TC", -apple-system, BlinkMacSystemFont, "PingFang HK", "Helvetica Neue", sans-serif;
      --primary: #009944;
      --primary-dark: #007d37;
      --accent: #00a651;
      --accent-soft: #eef8f0;
      --gold: #fecf13;
      --safe-top: env(safe-area-inset-top, 0px);
      --safe-bottom: env(safe-area-inset-bottom, 0px);
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    .hidden { display: none !important; }

    .frame-wrap {
      position: fixed;
      inset: 0;
      pointer-events: none;
    }
    .frame-wrap.desktop-frame {
      left: 50%;
      right: auto;
      width: 480px;
      margin-left: -240px;
    }

    /* Official 3-in-1 Top Bar (48px) */
    .topbar {
      position: absolute;
      top: 0; left: 0; right: 0;
      height: calc(48px + var(--safe-top));
      padding: var(--safe-top) 8px 0;
      background: var(--primary);
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 6px;
      pointer-events: auto;
      box-shadow: 0 1px 6px rgba(0, 0, 0, 0.16);
      z-index: 20;
    }
    .icon-btn {
      width: 36px; height: 36px;
      border-radius: 9px;
      border: none;
      background: rgba(255, 255, 255, 0.14);
      color: #ffffff;
      display: inline-flex; align-items: center; justify-content: center;
      cursor: pointer; flex-shrink: 0;
    }
    .icon-btn:active { background: rgba(255, 255, 255, 0.28); }
    .brand {
      flex: 1; min-width: 0;
      display: flex; align-items: center; gap: 6px; padding-left: 2px;
    }
    .brand-dot {
      width: 8px; height: 8px; border-radius: 999px;
      background: var(--gold); flex-shrink: 0;
    }
    .brand-title {
      font-size: 16px; font-weight: 700; letter-spacing: 0.2px;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .mode-chip {
      height: 28px; padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.45);
      background: rgba(255, 255, 255, 0.14);
      color: #ffffff;
      font-size: 12px; font-weight: 700;
      cursor: pointer; white-space: nowrap; flex-shrink: 0;
    }

    /* 4-Column Underline Sub-Tab Bar (40px, matches official Image 5) */
    .pills-bar {
      position: absolute;
      top: calc(48px + var(--safe-top));
      left: 0; right: 0;
      height: 40px;
      background: #ffffff;
      border-bottom: 1px solid #e5e7eb;
      display: flex;
      align-items: stretch;
      overflow-x: auto;
      scrollbar-width: none;
      pointer-events: auto;
      z-index: 19;
    }
    .pills-bar::-webkit-scrollbar { display: none; }
    .pills-bar.grid-4 .pill {
      flex: 1 1 0;
      padding: 0 4px;
    }
    .pill {
      flex: 0 0 auto;
      padding: 0 14px;
      border: none;
      border-bottom: 3px solid transparent;
      background: transparent;
      color: #374151;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .pill.active {
      color: var(--primary);
      font-weight: 700;
      border-bottom-color: var(--primary);
    }

    /* Expandable Search Bar */
    .search-bar {
      position: absolute;
      top: calc(88px + var(--safe-top));
      left: 0; right: 0;
      height: 50px;
      background: #ffffff;
      border-bottom: 1px solid #e5e7eb;
      display: flex; align-items: center; gap: 8px;
      padding: 0 10px;
      pointer-events: auto; z-index: 18;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
    }
    .search-input {
      flex: 1; height: 36px; border-radius: 10px;
      border: 1px solid #d1d5db; padding: 0 12px;
      font-size: 16px; outline: none; color: #111827; background: #f9fafb;
    }
    .filter-toggle {
      height: 34px; padding: 0 10px; border-radius: 999px;
      border: 1px solid #d1d5db; background: #f3f4f6;
      color: #374151; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;
    }
    .filter-toggle.active { background: #d62d2d; border-color: #d62d2d; color: #fff; }
    .filter-count { font-size: 11px; color: #6b7280; white-space: nowrap; }

    /* MixAllUp auto-precheck banner */
    .allup-banner {
      position: absolute;
      top: calc(88px + var(--safe-top));
      left: 8px; right: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      background: #eef8f0;
      border: 1px solid #86efac;
      color: #14532d;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 12.5px;
      font-weight: 700;
      pointer-events: auto;
      z-index: 22;
      box-shadow: 0 4px 12px rgba(0, 153, 68, 0.14);
    }
    .allup-banner-btn {
      height: 30px; padding: 0 12px; border-radius: 999px;
      border: none; background: #009944; color: #ffffff;
      font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;
    }

    /* Official Bottom White Action Strip (46px — 更新時間 + 過關易 + 黃色加入注項) */
    .action-strip {
      position: absolute;
      left: 0; right: 0;
      bottom: calc(56px + var(--safe-bottom));
      height: 46px;
      background: #ffffff;
      border-top: 1px solid #e5e7eb;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 0 10px 0 12px;
      pointer-events: auto;
      z-index: 20;
    }
    .action-left {
      display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1;
    }
    .update-time {
      font-size: 12px; color: #4b5563; font-weight: 500;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .easy-chip {
      height: 30px; padding: 0 11px; border-radius: 999px;
      border: none; background: #00a651; color: #ffffff;
      font-size: 12px; font-weight: 700; cursor: pointer;
      white-space: nowrap; flex-shrink: 0;
      box-shadow: 0 2px 6px rgba(0, 166, 81, 0.25);
    }
    .add-slip-btn {
      height: 34px; padding: 0 16px; border-radius: 999px;
      border: none; background: #d1d5db; color: #6b7280;
      font-size: 13.5px; font-weight: 700; cursor: pointer;
      white-space: nowrap; flex-shrink: 0;
      transition: background 0.15s ease, color 0.15s ease;
    }
    .add-slip-btn.ready {
      background: var(--gold);
      color: #111827;
      box-shadow: 0 2px 6px rgba(254, 207, 19, 0.45);
    }

    /* Official 6-Tab Bottom Navigation Bar (56px: 足球|過關|賽馬|六合彩|投注區|意見) */
    .bottom-tabs {
      position: absolute;
      left: 0; right: 0; bottom: 0;
      height: calc(56px + var(--safe-bottom));
      padding-bottom: var(--safe-bottom);
      background: #ffffff;
      border-top: 1px solid #e5e7eb;
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      pointer-events: auto;
      z-index: 21;
    }
    .tab-btn {
      position: relative;
      border: none; background: transparent; color: #6b7280;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 2px; font-size: 10.5px; font-weight: 600; cursor: pointer; padding: 3px 0;
      text-decoration: none; white-space: nowrap;
    }
    .tab-btn.tab-telegram { color: #229ED9; font-weight: 700; }
    .tab-btn.active { color: #111827; font-weight: 700; }
    .tab-btn.active svg { color: var(--primary); }
    .tab-badge {
      position: absolute; top: 4px; right: calc(50% - 19px);
      min-width: 17px; height: 17px; padding: 0 4px;
      border-radius: 999px; background: #d62d2d; color: #ffffff;
      font-size: 10px; font-weight: 800;
      display: inline-flex; align-items: center; justify-content: center;
    }

    /* Slide-over Drawer */
    .scrim {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.48);
      pointer-events: auto; z-index: 40;
    }
    .drawer {
      position: fixed; top: 0; bottom: 0; left: 0;
      width: min(300px, 84vw); background: #ffffff;
      pointer-events: auto; z-index: 41;
      display: flex; flex-direction: column;
      box-shadow: 8px 0 30px rgba(15, 23, 42, 0.25);
      padding-bottom: var(--safe-bottom);
    }
    .drawer-head {
      height: calc(52px + var(--safe-top));
      padding: var(--safe-top) 14px 0;
      background: var(--primary); color: #ffffff;
      display: flex; align-items: center; justify-content: space-between;
      font-size: 16px; font-weight: 700;
    }
    .drawer-body { flex: 1; overflow-y: auto; padding: 12px; }
    .drawer-notice {
      background: #fef9c3; border: 1px solid #fde047; border-radius: 10px;
      padding: 10px; font-size: 12px; line-height: 1.45; color: #713f12; margin-bottom: 10px;
    }
    .drawer-section-title {
      font-size: 11px; font-weight: 700; color: #6b7280; margin: 10px 4px 6px;
    }
    .drawer-item {
      width: 100%; min-height: 44px; border-radius: 10px;
      border: none; background: transparent; color: #111827;
      font-size: 14px; font-weight: 600; text-align: left;
      padding: 0 12px; display: flex; align-items: center; cursor: pointer;
    }
    .drawer-item.active { background: var(--accent-soft); color: var(--primary); font-weight: 700; }
    .drawer-footer {
      border-top: 1px solid #e5e7eb; padding: 10px 12px;
      display: grid; grid-template-columns: 1fr 1fr; gap: 8px;
    }
    .drawer-action {
      min-height: 40px; border-radius: 10px; border: 1px solid #d1d5db;
      background: #f9fafb; color: #111827; font-size: 13px; font-weight: 700; cursor: pointer;
    }
    .drawer-action.primary { background: var(--primary); border-color: var(--primary); color: #fff; }

    /* Betslip Sheet Scrim & Header (with built-in 過關易 [開始] button!) */
    .sheet-scrim {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.54);
      pointer-events: auto; z-index: 50;
    }
    .sheet-header {
      position: fixed; left: 0; right: 0;
      bottom: calc(86dvh - 48px);
      height: 48px;
      background: #122c68; color: #ffffff;
      border-radius: 18px 18px 0 0;
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 0 12px 0 14px;
      pointer-events: auto; z-index: 60;
      box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.22);
    }
    .sheet-header.desktop-frame {
      left: 50%; right: auto; width: 480px; margin-left: -240px;
    }
    .sheet-title-wrap { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .sheet-title { font-size: 15px; font-weight: 700; white-space: nowrap; }
    .sheet-allup-btn {
      height: 30px; padding: 0 12px; border-radius: 999px;
      border: none; background: #00a651; color: #ffffff;
      font-size: 12.5px; font-weight: 700; cursor: pointer;
      white-space: nowrap; flex-shrink: 0;
    }

    /* ============ 「過關易」 Modal Sheet (Images 7 & 8) ============ */
    .modal-scrim {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.58);
      pointer-events: auto; z-index: 80;
    }
    .allup-modal {
      position: fixed; left: 0; right: 0; bottom: 0;
      height: 88dvh; max-height: 88dvh;
      background: #ffffff;
      border-radius: 20px 20px 0 0;
      display: flex; flex-direction: column;
      pointer-events: auto; z-index: 81;
      overflow: hidden;
      box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.32);
    }
    .allup-modal.desktop-frame {
      left: 50%; right: auto; width: 480px; margin-left: -240px;
    }
    .am-head {
      height: 48px; padding: 0 14px;
      display: flex; align-items: center; justify-content: center;
      position: relative; border-bottom: 1px solid #e5e7eb; flex-shrink: 0;
    }
    .am-title { font-size: 16px; font-weight: 700; color: #111827; }
    .am-close {
      position: absolute; right: 10px; width: 34px; height: 34px;
      border: none; background: transparent; color: #374151;
      display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
    }
    .am-controls {
      display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
      padding: 10px 14px; align-items: center; flex-shrink: 0;
    }
    .am-formula-btn {
      height: 38px; padding: 0 12px; border-radius: 8px;
      border: 1px solid #d1d5db; background: #ffffff;
      color: #111827; font-size: 15px; font-weight: 700;
      display: flex; align-items: center; justify-content: space-between; cursor: pointer;
    }
    .am-stake-wrap {
      display: flex; align-items: center; gap: 6px;
    }
    .am-stake-label { font-size: 14px; font-weight: 700; color: #374151; white-space: nowrap; }
    .am-stake-box {
      flex: 1; height: 38px; border-radius: 8px;
      border: 1px solid #d1d5db; background: #f9fafb;
      padding: 0 10px; display: flex; align-items: center; justify-content: space-between;
      font-size: 15px; font-weight: 700; color: #111827; cursor: pointer;
    }
    .am-stats {
      background: #eef8f0; border-top: 1px solid #d1fae5; border-bottom: 1px solid #d1fae5;
      padding: 10px 14px;
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;
      flex-shrink: 0;
    }
    .am-stat-label { font-size: 11px; color: #374151; font-weight: 600; }
    .am-stat-val { font-size: 15px; font-weight: 800; color: #111827; margin-top: 2px; }
    .am-stat-val.green { color: #007d37; }
    .am-legs {
      flex: 1; overflow-y: auto; padding: 6px 14px 12px;
      -webkit-overflow-scrolling: touch;
    }
    .am-empty {
      padding: 28px 12px; text-align: center; color: #6b7280; font-size: 13.5px; line-height: 1.55;
    }
    .am-leg {
      display: flex; align-items: flex-start; gap: 10px;
      padding: 10px 0; border-bottom: 1px solid #eef0f3;
    }
    .am-leg input[type="checkbox"] {
      width: 22px; height: 22px; accent-color: #00a651; margin-top: 2px; flex-shrink: 0;
    }
    .am-leg-info { flex: 1; min-width: 0; }
    .am-leg-id { font-size: 12px; font-weight: 700; color: #475569; }
    .am-leg-title { font-size: 14px; font-weight: 700; color: #111827; margin-top: 1px; }
    .am-leg-meta { font-size: 13px; color: #374151; margin-top: 2px; }
    .am-opt {
      display: flex; align-items: center; gap: 8px;
      padding: 8px 14px;
      background: #f9fafb; border-top: 1px solid #e5e7eb;
      font-size: 12.5px; font-weight: 600; color: #374151;
      flex-shrink: 0; cursor: pointer;
    }
    .am-opt input[type="checkbox"] {
      width: 18px; height: 18px; accent-color: #00a651; flex-shrink: 0;
    }
    .am-cta-bar {
      padding: 10px 14px calc(10px + var(--safe-bottom));
      border-top: 1px solid #e5e7eb; background: #ffffff; flex-shrink: 0;
    }
    .am-go-btn {
      width: 100%; height: 44px; border-radius: 999px;
      border: none; background: #00a651; color: #ffffff;
      font-size: 15px; font-weight: 700; cursor: pointer;
    }
    .am-go-btn:disabled { background: #d1d5db; color: #6b7280; cursor: not-allowed; }

    /* Yellow Quick-Amount Numeric Keypad (Image 7) */
    .keypad {
      background: #e5e7eb; padding: 8px 8px calc(8px + var(--safe-bottom));
      flex-shrink: 0; border-top: 1px solid #d1d5db;
    }
    .kp-chips {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 6px;
    }
    .kp-chip {
      height: 38px; border: none; border-radius: 8px;
      background: #fecf13; color: #111827; font-size: 15px; font-weight: 800; cursor: pointer;
    }
    .kp-grid {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px;
    }
    .kp-key {
      height: 44px; border: none; border-radius: 8px;
      background: #ffffff; color: #111827; font-size: 18px; font-weight: 700; cursor: pointer;
      box-shadow: 0 1px 1px rgba(0,0,0,0.08);
    }
    .kp-key.done { grid-row: span 2; height: auto; background: #e5e7eb; border: 1px solid #cbd5e1; font-size: 15px; }
    .kp-key.clear { font-size: 14px; }

    /* Formula Picker Bottom Sheet (Image 8) */
    .picker-overlay {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.45);
      pointer-events: auto; z-index: 90;
    }
    .picker-sheet {
      position: fixed; left: 0; right: 0; bottom: 0;
      background: #ffffff; border-radius: 20px 20px 0 0;
      pointer-events: auto; z-index: 91;
      padding-bottom: calc(12px + var(--safe-bottom));
      box-shadow: 0 -8px 30px rgba(0, 0, 0, 0.25);
    }
    .picker-sheet.desktop-frame {
      left: 50%; right: auto; width: 480px; margin-left: -240px;
    }
    .picker-list {
      max-height: 220px; overflow-y: auto; padding: 8px 14px;
    }
    .picker-item {
      width: 100%; height: 44px; border: none; border-radius: 10px;
      background: transparent; color: #6b7280;
      font-size: 16px; font-weight: 700; cursor: pointer;
    }
    .picker-item.selected { background: #f3f4f6; color: #111827; font-size: 18px; }
    .picker-done {
      margin: 6px 14px 0; width: calc(100% - 28px); height: 44px;
      border-radius: 999px; border: none;
      background: #00c06c; color: #ffffff; font-size: 15px; font-weight: 700; cursor: pointer;
    }

    /* Floating Re-enable Pill when App Mode is OFF */
    .enable-pill {
      position: fixed; right: 16px; bottom: calc(20px + var(--safe-bottom));
      height: 44px; padding: 0 16px; border-radius: 999px;
      border: 2px solid var(--gold); background: #122c68; color: #ffffff;
      font-size: 14px; font-weight: 700;
      box-shadow: 0 8px 24px rgba(18, 44, 104, 0.38);
      display: inline-flex; align-items: center; gap: 8px;
      cursor: pointer; pointer-events: auto; z-index: 70;
    }
    .enable-pill-dot { width: 8px; height: 8px; border-radius: 999px; background: var(--gold); }
  `;
}

export function createAppShell({
  onNavigateTab,
  onSelectMenu,
  onToggleMode,
  onToggleBetslip,
  onTriggerAddToSlip,
  onToggleLanguage,
  onFilterChange,
  onBack,
  onToggleCompact,
  onStartMixAllUp,
  onClickMixAllUpNext,
  onBeforeOpenAllUp,
  onApplyNativeAllUp,
  getAllUpLegs,
}) {
  const host = document.createElement("hkjc-app-shell");
  const shadow = host.attachShadow({ mode: "open" });

  const styleEl = document.createElement("style");
  styleEl.textContent = buildShadowStyles();
  shadow.appendChild(styleEl);

  const root = document.createElement("div");
  root.innerHTML = `
    <div class="frame-wrap hidden" id="frameWrap">
      <header class="topbar" id="topbar">
        <button class="icon-btn" id="btnMenu" type="button" aria-label="開啟市場選單">${ICONS.menu}</button>
        <button class="icon-btn hidden" id="btnBack" type="button" aria-label="返回">${ICONS.back}</button>
        <div class="brand">
          <span class="brand-dot"></span>
          <span class="brand-title" id="brandTitle">足智彩</span>
        </div>
        <button class="icon-btn" id="btnSearch" type="button" aria-label="搜尋賽事或馬匹">${ICONS.search}</button>
        <button class="mode-chip" id="btnToggleOriginal" type="button">原版</button>
      </header>

      <nav class="pills-bar" id="pillsBar" aria-label="玩法分頁"></nav>

      <div class="search-bar hidden" id="searchBar">
        <input class="search-input" id="searchInput" type="search" placeholder="搜尋隊伍、聯賽、編號..." autocomplete="off" />
        <button class="filter-toggle hidden" id="btnInplayOnly" type="button">僅即場</button>
        <span class="filter-count hidden" id="filterCount"></span>
        <button class="icon-btn" style="color:#374151;background:#f3f4f6;width:34px;height:34px;" id="btnCloseSearch" type="button" aria-label="關閉搜尋">${ICONS.close}</button>
      </div>

      <div class="allup-banner hidden" id="allupBanner">
        <span id="allupBannerText">已自動勾選場次</span>
        <button class="allup-banner-btn" id="btnAllupBannerNext" type="button">下一步</button>
      </div>

      <div class="action-strip" id="actionStrip">
        <div class="action-left">
          <span class="update-time" id="updateTimeText">bet.hkjc.com</span>
          <button class="easy-chip hidden" id="btnQuickAllUp" type="button">過關易</button>
        </div>
        <button class="add-slip-btn" id="btnAddToSlip" type="button">加入注項</button>
      </div>

      <nav class="bottom-tabs" id="bottomTabs" aria-label="主要導覽">
        <button class="tab-btn" data-tab="football" type="button">${ICONS.football}<span>足球</span></button>
        <button class="tab-btn" data-tab="mixallup" type="button">${ICONS.parlay}<span>過關</span></button>
        <button class="tab-btn" data-tab="racing" type="button">${ICONS.racing}<span>賽馬</span></button>
        <button class="tab-btn" data-tab="marksix" type="button">${ICONS.marksix}<span>六合彩</span></button>
        <button class="tab-btn" data-tab="betslip" type="button">${ICONS.slip}<span>投注區</span><span class="tab-badge hidden" id="tabSlipBadge">0</span></button>
        <a class="tab-btn tab-telegram" id="tabFeedbackTg" href="https://t.me/r4e954" target="_blank" rel="noopener noreferrer" aria-label="透過 Telegram 聯絡意見回饋">${ICONS.telegram}<span>意見</span></a>
      </nav>
    </div>

    <div class="scrim hidden" id="drawerScrim"></div>
    <aside class="drawer hidden" id="drawer" aria-label="市場及工具選單">
      <div class="drawer-head">
        <span id="drawerTitle">HKJC 市場選單</span>
        <button class="icon-btn" id="btnCloseDrawer" type="button" aria-label="關閉選單">${ICONS.close}</button>
      </div>
      <div class="drawer-body" id="drawerBody"></div>
      <div class="drawer-footer">
        <button class="drawer-action" id="btnDrawerLang" type="button">ENG / 繁</button>
        <button class="drawer-action" id="btnDrawerCompact" type="button">緊湊模式</button>
        <button class="drawer-action primary" style="grid-column:span 2;" id="btnDrawerOriginal" type="button">切換回原版網頁</button>
      </div>
    </aside>

    <div class="sheet-scrim hidden" id="sheetScrim"></div>
    <div class="sheet-header hidden" id="sheetHeader">
      <div class="sheet-title-wrap">
        <span class="sheet-title" id="sheetTitleText">投注區</span>
        <button class="sheet-allup-btn" id="btnSheetAllUp" type="button">過關易 開始</button>
      </div>
      <button class="icon-btn" id="btnCloseSheet" type="button" aria-label="關閉投注單">${ICONS.close}</button>
    </div>

    <div class="modal-scrim hidden" id="allupScrim"></div>
    <section class="allup-modal hidden" id="allupModal" aria-label="過關易">
      <div class="am-head">
        <span class="am-title">過關易</span>
        <button class="am-close" id="btnCloseAllUp" type="button" aria-label="關閉過關易">${ICONS.close}</button>
      </div>
      <div class="am-controls">
        <button class="am-formula-btn" id="btnOpenFormula" type="button">
          <span id="amFormulaLabel">--</span>
          ${ICONS.chevDown}
        </button>
        <div class="am-stake-wrap">
          <span class="am-stake-label">金額</span>
          <button class="am-stake-box" id="btnOpenKeypad" type="button">
            <span>$</span>
            <span id="amStakeVal">10</span>
          </button>
        </div>
      </div>
      <div class="am-stats">
        <div>
          <div class="am-stat-label">總投注金額</div>
          <div class="am-stat-val" id="amTotalStake">--</div>
        </div>
        <div>
          <div class="am-stat-label">最高派彩</div>
          <div class="am-stat-val" id="amMaxPayout">--</div>
        </div>
        <div>
          <div class="am-stat-label">最高淨回報</div>
          <div class="am-stat-val green" id="amMaxNet">--</div>
        </div>
      </div>
      <div class="am-legs" id="amLegs"></div>
      <div class="keypad hidden" id="amKeypad">
        <div class="kp-chips">
          <button class="kp-chip" data-chip="10" type="button">$10</button>
          <button class="kp-chip" data-chip="20" type="button">$20</button>
          <button class="kp-chip" data-chip="50" type="button">$50</button>
          <button class="kp-chip" data-chip="100" type="button">$100</button>
        </div>
        <div class="kp-grid">
          <button class="kp-key" data-key="1" type="button">1</button>
          <button class="kp-key" data-key="2" type="button">2</button>
          <button class="kp-key" data-key="3" type="button">3</button>
          <button class="kp-key done" data-key="done" type="button">完成</button>
          <button class="kp-key" data-key="4" type="button">4</button>
          <button class="kp-key" data-key="5" type="button">5</button>
          <button class="kp-key" data-key="6" type="button">6</button>
          <button class="kp-key" data-key="7" type="button">7</button>
          <button class="kp-key" data-key="8" type="button">8</button>
          <button class="kp-key" data-key="9" type="button">9</button>
          <button class="kp-key clear" data-key="clear" type="button">清除</button>
          <button class="kp-key" data-key="0" type="button">0</button>
          <button class="kp-key" data-key="00" type="button">00</button>
          <button class="kp-key" data-key="back" type="button">⌫</button>
        </div>
      </div>
      <label class="am-opt">
        <input type="checkbox" id="amRemoveSingles" checked />
        <span>加入過關後自動移除已合併的單場（避免重複下注）</span>
      </label>
      <div class="am-cta-bar">
        <button class="am-go-btn" id="btnGoMixAllUp" type="button">前往馬會過關並自動勾選</button>
      </div>
    </section>

    <div class="picker-overlay hidden" id="pickerOverlay"></div>
    <div class="picker-sheet hidden" id="pickerSheet">
      <div class="am-head">
        <span class="am-title">過關方式</span>
        <button class="am-close" id="btnClosePicker" type="button" aria-label="關閉">${ICONS.close}</button>
      </div>
      <div class="picker-list" id="pickerList"></div>
      <button class="picker-done" id="btnPickerDone" type="button">完成</button>
    </div>

    <button class="enable-pill hidden" id="btnEnableApp" type="button">
      <span class="enable-pill-dot"></span>
      <span>App 模式</span>
    </button>
  `;
  shadow.appendChild(root);

  const refs = {
    frameWrap: shadow.getElementById("frameWrap"),
    btnMenu: shadow.getElementById("btnMenu"),
    btnBack: shadow.getElementById("btnBack"),
    brandTitle: shadow.getElementById("brandTitle"),
    btnSearch: shadow.getElementById("btnSearch"),
    btnToggleOriginal: shadow.getElementById("btnToggleOriginal"),
    pillsBar: shadow.getElementById("pillsBar"),
    searchBar: shadow.getElementById("searchBar"),
    searchInput: shadow.getElementById("searchInput"),
    btnInplayOnly: shadow.getElementById("btnInplayOnly"),
    filterCount: shadow.getElementById("filterCount"),
    btnCloseSearch: shadow.getElementById("btnCloseSearch"),
    allupBanner: shadow.getElementById("allupBanner"),
    allupBannerText: shadow.getElementById("allupBannerText"),
    btnAllupBannerNext: shadow.getElementById("btnAllupBannerNext"),
    actionStrip: shadow.getElementById("actionStrip"),
    updateTimeText: shadow.getElementById("updateTimeText"),
    btnQuickAllUp: shadow.getElementById("btnQuickAllUp"),
    btnAddToSlip: shadow.getElementById("btnAddToSlip"),
    bottomTabs: shadow.getElementById("bottomTabs"),
    tabSlipBadge: shadow.getElementById("tabSlipBadge"),
    drawerScrim: shadow.getElementById("drawerScrim"),
    drawer: shadow.getElementById("drawer"),
    drawerTitle: shadow.getElementById("drawerTitle"),
    drawerBody: shadow.getElementById("drawerBody"),
    btnCloseDrawer: shadow.getElementById("btnCloseDrawer"),
    btnDrawerLang: shadow.getElementById("btnDrawerLang"),
    btnDrawerCompact: shadow.getElementById("btnDrawerCompact"),
    btnDrawerOriginal: shadow.getElementById("btnDrawerOriginal"),
    sheetScrim: shadow.getElementById("sheetScrim"),
    sheetHeader: shadow.getElementById("sheetHeader"),
    sheetTitleText: shadow.getElementById("sheetTitleText"),
    btnSheetAllUp: shadow.getElementById("btnSheetAllUp"),
    btnCloseSheet: shadow.getElementById("btnCloseSheet"),
    allupScrim: shadow.getElementById("allupScrim"),
    allupModal: shadow.getElementById("allupModal"),
    btnCloseAllUp: shadow.getElementById("btnCloseAllUp"),
    btnOpenFormula: shadow.getElementById("btnOpenFormula"),
    amFormulaLabel: shadow.getElementById("amFormulaLabel"),
    btnOpenKeypad: shadow.getElementById("btnOpenKeypad"),
    amStakeVal: shadow.getElementById("amStakeVal"),
    amTotalStake: shadow.getElementById("amTotalStake"),
    amMaxPayout: shadow.getElementById("amMaxPayout"),
    amMaxNet: shadow.getElementById("amMaxNet"),
    amLegs: shadow.getElementById("amLegs"),
    amKeypad: shadow.getElementById("amKeypad"),
    amRemoveSingles: shadow.getElementById("amRemoveSingles"),
    btnGoMixAllUp: shadow.getElementById("btnGoMixAllUp"),
    pickerOverlay: shadow.getElementById("pickerOverlay"),
    pickerSheet: shadow.getElementById("pickerSheet"),
    pickerList: shadow.getElementById("pickerList"),
    btnClosePicker: shadow.getElementById("btnClosePicker"),
    btnPickerDone: shadow.getElementById("btnPickerDone"),
    btnEnableApp: shadow.getElementById("btnEnableApp"),
  };

  let drawerOpen = false;
  let searchOpen = false;
  let inplayOnly = false;
  let lastPillsSignature = "";
  let allUpOpen = false;
  let allUpLegs = [];
  let allUpFormula = "";
  let allUpStakeStr = "10";
  let pickerDraftFormula = "";
  let currentDesktopFrame = false;

  function setDrawerOpen(open) {
    drawerOpen = Boolean(open);
    refs.drawer.classList.toggle("hidden", !drawerOpen);
    refs.drawerScrim.classList.toggle("hidden", !drawerOpen);
  }

  function setSearchOpen(open) {
    searchOpen = Boolean(open);
    refs.searchBar.classList.toggle("hidden", !searchOpen);
    document.documentElement.setAttribute("data-hkjc-search-open", searchOpen ? "true" : "false");
    if (searchOpen) {
      setTimeout(() => refs.searchInput.focus(), 40);
    } else {
      refs.searchInput.value = "";
      inplayOnly = false;
      refs.btnInplayOnly.classList.remove("active");
      onFilterChange({ query: "", inplayOnly: false });
    }
  }

  function renderAllUpModal() {
    const activeLegs = allUpLegs.filter((l) => l.checked);
    const formulas = getAvailableFormulas(activeLegs.length);
    if (!formulas.includes(allUpFormula)) {
      allUpFormula = formulas[0] || "";
    }
    refs.amFormulaLabel.textContent = allUpFormula || "--";
    refs.amStakeVal.textContent = allUpStakeStr || "0";

    const stakeNum = parseInt(allUpStakeStr || "0", 10) || 0;
    const calc = calculateAllUp({
      oddsList: activeLegs.map((l) => l.odds),
      formula: allUpFormula,
      unitStake: stakeNum,
    });
    refs.amTotalStake.textContent = calc.totalStake > 0 ? formatHkDollar(calc.totalStake) : "--";
    refs.amMaxPayout.textContent = calc.maxPayout > 0 ? formatHkDollar(calc.maxPayout) : "--";
    refs.amMaxNet.textContent = calc.maxNetReturn > 0 ? formatHkDollar(calc.maxNetReturn) : "--";

    if (allUpLegs.length === 0) {
      refs.amLegs.innerHTML = `<div class="am-empty">暫時未偵測到足球注項。<br/>請先在足球頁勾選 <strong>2 場或以上</strong> 賽事，或把注項加入投注區再按「過關易」。</div>`;
    } else {
      refs.amLegs.innerHTML = allUpLegs
        .map(
          (leg, idx) => `
          <label class="am-leg">
            <input type="checkbox" data-leg-idx="${idx}" ${leg.checked ? "checked" : ""} />
            <div class="am-leg-info">
              <div class="am-leg-id">${escapeHtml(leg.frontId || "足球")}</div>
              <div class="am-leg-title">${escapeHtml(leg.title)}</div>
              <div class="am-leg-meta">${escapeHtml(leg.market)} · <strong>${escapeHtml(leg.selection)}</strong></div>
            </div>
          </label>`
        )
        .join("");
    }

    const canNative = activeLegs.length >= 2 && activeLegs.every((l) => l.allUpBoxTestId);
    refs.btnGoMixAllUp.disabled = activeLegs.length < 2;
    refs.btnGoMixAllUp.textContent =
      activeLegs.length >= 2
        ? canNative
          ? `加入過關至投注區 (${activeLegs.length} 場)`
          : `前往馬會過關並自動勾選 (${activeLegs.length} 場)`
        : "請最少勾選 2 場賽事";
  }

  async function openAllUpModal(fromQuickChip = false) {
    if (fromQuickChip && typeof onBeforeOpenAllUp === "function") {
      await onBeforeOpenAllUp();
    }
    allUpLegs = (typeof getAllUpLegs === "function" ? getAllUpLegs() : []).map((l) => ({
      ...l,
      checked: true,
    }));
    const formulas = getAvailableFormulas(allUpLegs.length);
    allUpFormula = formulas[0] || "";
    allUpOpen = true;
    document.documentElement.setAttribute("data-hkjc-allup-open", "true");
    refs.allupScrim.classList.remove("hidden");
    refs.allupModal.classList.remove("hidden");
    refs.allupModal.classList.toggle("desktop-frame", currentDesktopFrame);
    refs.amKeypad.classList.remove("hidden");
    renderAllUpModal();
  }

  function closeAllUpModal() {
    allUpOpen = false;
    document.documentElement.removeAttribute("data-hkjc-allup-open");
    refs.allupScrim.classList.add("hidden");
    refs.allupModal.classList.add("hidden");
    closePicker();
  }

  function openPicker() {
    const activeCount = allUpLegs.filter((l) => l.checked).length;
    const formulas = getAvailableFormulas(activeCount);
    if (formulas.length === 0) return;
    pickerDraftFormula = allUpFormula || formulas[0];
    refs.pickerList.innerHTML = formulas
      .map(
        (f) =>
          `<button class="picker-item ${f === pickerDraftFormula ? "selected" : ""}" type="button" data-formula="${f}">${f}</button>`
      )
      .join("");
    refs.pickerOverlay.classList.remove("hidden");
    refs.pickerSheet.classList.remove("hidden");
    refs.pickerSheet.classList.toggle("desktop-frame", currentDesktopFrame);
  }

  function closePicker() {
    refs.pickerOverlay.classList.add("hidden");
    refs.pickerSheet.classList.add("hidden");
  }

  // Event bindings
  refs.btnMenu.addEventListener("click", () => setDrawerOpen(true));
  refs.btnCloseDrawer.addEventListener("click", () => setDrawerOpen(false));
  refs.drawerScrim.addEventListener("click", () => setDrawerOpen(false));
  refs.btnBack.addEventListener("click", () => onBack());
  refs.btnSearch.addEventListener("click", () => setSearchOpen(!searchOpen));
  refs.btnCloseSearch.addEventListener("click", () => setSearchOpen(false));
  refs.btnToggleOriginal.addEventListener("click", () => onToggleMode("off"));
  refs.btnDrawerOriginal.addEventListener("click", () => {
    setDrawerOpen(false);
    onToggleMode("off");
  });
  refs.btnEnableApp.addEventListener("click", () => onToggleMode("always"));
  refs.btnDrawerLang.addEventListener("click", () => {
    setDrawerOpen(false);
    onToggleLanguage();
  });
  refs.btnDrawerCompact.addEventListener("click", () => onToggleCompact());

  refs.btnAddToSlip.addEventListener("click", () => onTriggerAddToSlip());
  refs.btnQuickAllUp.addEventListener("click", () => openAllUpModal(true));
  refs.btnSheetAllUp.addEventListener("click", () => openAllUpModal(false));
  refs.btnCloseAllUp.addEventListener("click", () => closeAllUpModal());
  refs.allupScrim.addEventListener("click", () => closeAllUpModal());
  refs.btnCloseSheet.addEventListener("click", () => onToggleBetslip(false));
  refs.sheetScrim.addEventListener("click", () => onToggleBetslip(false));
  refs.btnAllupBannerNext.addEventListener("click", () => onClickMixAllUpNext());

  refs.btnOpenFormula.addEventListener("click", () => openPicker());
  refs.btnClosePicker.addEventListener("click", () => closePicker());
  refs.pickerOverlay.addEventListener("click", () => closePicker());
  refs.pickerList.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-formula]");
    if (!btn) return;
    pickerDraftFormula = btn.getAttribute("data-formula");
    for (const el of refs.pickerList.querySelectorAll(".picker-item")) {
      el.classList.toggle("selected", el.getAttribute("data-formula") === pickerDraftFormula);
    }
  });
  refs.btnPickerDone.addEventListener("click", () => {
    if (pickerDraftFormula) allUpFormula = pickerDraftFormula;
    closePicker();
    renderAllUpModal();
  });

  refs.btnOpenKeypad.addEventListener("click", () => {
    refs.amKeypad.classList.toggle("hidden");
  });
  refs.amKeypad.addEventListener("click", (ev) => {
    const chip = ev.target.closest("[data-chip]");
    if (chip) {
      allUpStakeStr = chip.getAttribute("data-chip");
      renderAllUpModal();
      return;
    }
    const keyBtn = ev.target.closest("[data-key]");
    if (!keyBtn) return;
    const key = keyBtn.getAttribute("data-key");
    if (key === "done") {
      refs.amKeypad.classList.add("hidden");
      return;
    }
    if (key === "clear") {
      allUpStakeStr = "";
    } else if (key === "back") {
      allUpStakeStr = allUpStakeStr.slice(0, -1);
    } else {
      const next = (allUpStakeStr === "0" ? "" : allUpStakeStr) + key;
      allUpStakeStr = next.slice(0, 6);
    }
    renderAllUpModal();
  });

  refs.amLegs.addEventListener("change", (ev) => {
    const cb = ev.target.closest("[data-leg-idx]");
    if (!cb) return;
    const idx = parseInt(cb.getAttribute("data-leg-idx"), 10);
    if (allUpLegs[idx]) {
      allUpLegs[idx].checked = cb.checked;
      renderAllUpModal();
    }
  });

  refs.btnGoMixAllUp.addEventListener("click", async () => {
    const activeLegs = allUpLegs.filter((l) => l.checked);
    const allUpBoxTestIds = activeLegs.map((l) => l.allUpBoxTestId).filter(Boolean);
    const frontIds = activeLegs.map((l) => l.frontId).filter(Boolean);
    const unitStake = parseInt(allUpStakeStr || "0", 10) || 10;

    if (
      allUpBoxTestIds.length >= 2 &&
      allUpBoxTestIds.length === activeLegs.length &&
      typeof onApplyNativeAllUp === "function"
    ) {
      refs.btnGoMixAllUp.disabled = true;
      refs.btnGoMixAllUp.textContent = "正在加入過關...";
      const res = await onApplyNativeAllUp({
        allUpBoxTestIds,
        formula: allUpFormula,
        unitStake,
        removeSingles: refs.amRemoveSingles ? refs.amRemoveSingles.checked : true,
      });
      if (res && res.ok) {
        closeAllUpModal();
        onToggleBetslip(true);
        return;
      }
      refs.btnGoMixAllUp.disabled = false;
      renderAllUpModal();
      return;
    }

    closeAllUpModal();
    onToggleBetslip(false);
    if (typeof onStartMixAllUp === "function") {
      onStartMixAllUp({ frontIds, formula: allUpFormula, unitStake });
    }
  });

  refs.searchInput.addEventListener("input", () => {
    onFilterChange({ query: refs.searchInput.value, inplayOnly });
  });
  refs.btnInplayOnly.addEventListener("click", () => {
    inplayOnly = !inplayOnly;
    refs.btnInplayOnly.classList.toggle("active", inplayOnly);
    onFilterChange({ query: refs.searchInput.value, inplayOnly });
  });

  refs.bottomTabs.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-tab]");
    if (!btn) return;
    const tab = btn.getAttribute("data-tab");
    if (tab === "betslip") {
      onToggleBetslip(true);
    } else if (tab === "mixallup") {
      onToggleBetslip(false);
      onSelectMenu("", "/ch/football/mixallup");
    } else {
      onToggleBetslip(false);
      onNavigateTab(tab);
    }
  });

  refs.pillsBar.addEventListener("click", (ev) => {
    const pill = ev.target.closest("[data-selector], [data-href]");
    if (!pill) return;
    const selector = pill.getAttribute("data-selector");
    const href = pill.getAttribute("data-href");
    if (selector || href) onSelectMenu(selector, href);
  });

  refs.drawerBody.addEventListener("click", (ev) => {
    const item = ev.target.closest("[data-selector], [data-href]");
    if (!item) return;
    const selector = item.getAttribute("data-selector");
    const href = item.getAttribute("data-href");
    setDrawerOpen(false);
    if (selector || href) onSelectMenu(selector, href);
  });

  function update(state) {
    const {
      enabled,
      desktopFrame,
      betslipOpen,
      route,
      leftItems,
      topItems,
      betslip,
      noticeText,
      filterStats,
      compactCards,
      lastUpdateText,
      allUpLegCount,
      allUpBannerMsg,
      mixDetail,
    } = state;

    currentDesktopFrame = Boolean(enabled && desktopFrame);
    refs.frameWrap.classList.toggle("hidden", !enabled);
    refs.frameWrap.classList.toggle("desktop-frame", currentDesktopFrame);
    refs.btnEnableApp.classList.toggle("hidden", enabled);

    if (!enabled) {
      setDrawerOpen(false);
      closeAllUpModal();
      refs.sheetScrim.classList.add("hidden");
      refs.sheetHeader.classList.add("hidden");
      return;
    }

    const theme = getThemeForVertical(route.vertical);
    host.style.setProperty("--primary", theme.primary);
    host.style.setProperty("--primary-dark", theme.primaryDark);
    host.style.setProperty("--accent", theme.accent);
    host.style.setProperty("--accent-soft", theme.accentSoft);

    const isEn = route.lang === "en";
    refs.brandTitle.textContent = route.isMatchDetail
      ? isEn
        ? "All Odds"
        : "所有賠率"
      : isEn
        ? theme.titleEn
        : theme.titleZh;
    refs.drawerTitle.textContent = isEn ? theme.titleEn : theme.titleZh;

    refs.btnBack.classList.toggle("hidden", !route.isMatchDetail);
    refs.btnSearch.classList.toggle("hidden", route.vertical === "marksix" || route.vertical === "other");
    refs.btnInplayOnly.classList.toggle("hidden", route.vertical !== "football");

    // 4-column underline tabs (hidden on Match Detail to match Image 2)
    const showPills = !route.isMatchDetail && route.vertical !== "other" && leftItems.length > 0;
    refs.pillsBar.classList.toggle("hidden", !showPills);
    refs.pillsBar.classList.toggle("grid-4", route.vertical === "football" && leftItems.length === 4);
    if (showPills) {
      const sig = leftItems.map((i) => `${i.id}:${i.label}:${i.href || ""}:${i.active ? 1 : 0}`).join("|");
      if (sig !== lastPillsSignature) {
        lastPillsSignature = sig;
        refs.pillsBar.innerHTML = leftItems
          .map(
            (item) =>
              `<button class="pill ${item.active ? "active" : ""}" type="button" data-selector="${escapeHtml(item.selector || "")}" data-href="${escapeHtml(item.href || "")}">${escapeHtml(item.label)}</button>`
          )
          .join("");
      }
    } else {
      lastPillsSignature = "";
    }

    // MixAllUp banner
    const showBanner = Boolean(allUpBannerMsg && route.isMixAllUp);
    refs.allupBanner.classList.toggle("hidden", !showBanner);
    if (showBanner) refs.allupBannerText.textContent = allUpBannerMsg;

    // Action strip (更新時間 / 過關 A/B/C 進度 + 過關易 + 黃色加入注項)
    const isMixDetail = Boolean(mixDetail && mixDetail.isDetail);
    refs.updateTimeText.textContent = isMixDetail
      ? mixDetail.summaryText
      : lastUpdateText || (isEn ? "bet.hkjc.com" : "HKJC 即時賠率");
    const showQuickAllUp =
      route.vertical === "football" && !isMixDetail && (allUpLegCount || 0) >= 2;
    refs.btnQuickAllUp.classList.toggle("hidden", !showQuickAllUp);
    if (showQuickAllUp) {
      refs.btnQuickAllUp.textContent = `過關易 (${allUpLegCount})`;
    }
    const readyToAdd = isMixDetail
      ? Boolean(mixDetail.canAdd)
      : Boolean(betslip.pendingChecks > 0 || betslip.canAddToSlip);
    refs.btnAddToSlip.classList.toggle("ready", readyToAdd);
    refs.btnAddToSlip.textContent =
      betslip.pendingChecks > 0
        ? `加入注項 (${betslip.pendingChecks})`
        : isEn
          ? "Add to Slip"
          : "加入注項";

    // Filter count
    if (searchOpen && filterStats && filterStats.total > 0) {
      refs.filterCount.textContent = `${filterStats.visible}/${filterStats.total}`;
      refs.filterCount.classList.remove("hidden");
    } else {
      refs.filterCount.classList.add("hidden");
    }

    // Drawer
    const noticeHtml = noticeText
      ? `<div class="drawer-notice"><strong>重要通告：</strong>${escapeHtml(noticeText)}</div>`
      : "";
    const marketHtml =
      leftItems.length > 0
        ? `<div class="drawer-section-title">${isEn ? "Markets" : "投注項目"}</div>` +
          leftItems
            .map(
              (item) =>
                `<button class="drawer-item ${item.active ? "active" : ""}" type="button" data-selector="${escapeHtml(item.selector || "")}" data-href="${escapeHtml(item.href || "")}"><span>${escapeHtml(item.label)}</span></button>`
            )
            .join("")
        : "";
    const utilityHtml =
      topItems.length > 0
        ? `<div class="drawer-section-title">${isEn ? "Info & Tools" : "資訊與工具"}</div>` +
          topItems
            .map(
              (item) =>
                `<button class="drawer-item" type="button" data-selector="${escapeHtml(item.selector || "")}"><span>${escapeHtml(item.label)}</span></button>`
            )
            .join("")
        : "";
    refs.drawerBody.innerHTML = noticeHtml + marketHtml + utilityHtml;
    refs.btnDrawerCompact.textContent = compactCards ? "標準列表" : "緊湊模式";

    // Bottom tabs active state
    const totalBadge = betslip.betCount || 0;
    refs.tabSlipBadge.textContent = String(totalBadge);
    refs.tabSlipBadge.classList.toggle("hidden", totalBadge <= 0);
    const tabBtns = refs.bottomTabs.querySelectorAll("[data-tab]");
    for (const btn of tabBtns) {
      const tab = btn.getAttribute("data-tab");
      let active = false;
      if (betslipOpen) active = tab === "betslip";
      else if (route.isMixAllUp) active = tab === "mixallup";
      else active = tab === route.vertical;
      btn.classList.toggle("active", active);
    }

    // Betslip Sheet header & scrim
    refs.sheetTitleText.textContent = totalBadge > 0 ? `傳送注項 (${totalBadge})` : "投注區・安全登入";
    refs.sheetScrim.classList.toggle("hidden", !betslipOpen);
    refs.sheetHeader.classList.toggle("hidden", !betslipOpen);
    refs.sheetHeader.classList.toggle("desktop-frame", currentDesktopFrame);
    if (allUpOpen) {
      refs.allupModal.classList.toggle("desktop-frame", currentDesktopFrame);
    }
  }

  return {
    host,
    update,
    setSearchOpen,
    setDrawerOpen,
    openAllUpModal,
    closeAllUpModal,
  };
}
