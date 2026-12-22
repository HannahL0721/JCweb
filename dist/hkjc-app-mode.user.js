// ==UserScript==
// @name         HKJC 3-in-1 App 模式
// @namespace    https://github.com/HannahL0721/JCweb
// @version      1.0.0
// @description  將 bet.hkjc.com（足球・賽馬・六合彩）手機網頁轉換為 App 介面，完整保留官方安全登入與投注確認。
// @homepageURL  https://hannahl0721.github.io/JCweb/
// @supportURL   https://t.me/r4e954
// @updateURL   https://hannahl0721.github.io/JCweb/downloads/hkjc-app-mode.user.js
// @downloadURL https://hannahl0721.github.io/JCweb/downloads/hkjc-app-mode.user.js
// @match        https://bet.hkjc.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(function () {
  "use strict";
  const STYLE_ID = "hkjc-app-mode-userscript-css";
  const CSS_TEXT = "/* HKJC 3-in-1 App Mode v2 — Non-destructive CSS Layer */\n/* Official HKJC 3-in-1 visual hierarchy + iOS Safari WebKit-safe Betslip scrollview */\n\nhtml[data-hkjc-app-mode=\"on\"] {\n  --hkjc-top-h: 48px;\n  --hkjc-pills-h: 40px;\n  --hkjc-action-h: 46px;\n  --hkjc-bottom-h: 56px;\n  --hkjc-safe-top: env(safe-area-inset-top, 0px);\n  --hkjc-safe-bottom: env(safe-area-inset-bottom, 0px);\n  --hkjc-primary: #009944;\n  --hkjc-accent: #00a651;\n  --hkjc-accent-soft: #eef8f0;\n  --hkjc-gold: #fecf13;\n  --hkjc-surface: #ffffff;\n  --hkjc-canvas: #f2f4f7;\n  --hkjc-border: #e5e7eb;\n  --hkjc-text: #111827;\n  --hkjc-muted: #6b7280;\n  overflow-x: clip !important;\n  background: var(--hkjc-canvas) !important;\n  -webkit-text-size-adjust: 100%;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-vertical=\"racing\"] {\n  --hkjc-primary: #122c68;\n  --hkjc-accent: #173e96;\n  --hkjc-accent-soft: #e8eefb;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-vertical=\"marksix\"] {\n  --hkjc-primary: #d62d2d;\n  --hkjc-accent: #d62d2d;\n  --hkjc-accent-soft: #fdecec;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-vertical=\"other\"] {\n  --hkjc-primary: #003c84;\n  --hkjc-accent: #003c84;\n  --hkjc-accent-soft: #eef4fc;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] body {\n  margin: 0 !important;\n  padding: 0 !important;\n  background: var(--hkjc-canvas) !important;\n  font-family: \"Noto Sans TC\", -apple-system, BlinkMacSystemFont, \"PingFang HK\", \"Helvetica Neue\", sans-serif !important;\n  color: var(--hkjc-text) !important;\n  overflow-x: clip !important;\n  min-width: 0 !important;\n  width: 100% !important;\n  box-sizing: border-box !important;\n}\n\n/* Desktop centered mobile-frame preview when forced on wide screen */\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-desktop-frame=\"on\"] {\n  background: #0f172a !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-desktop-frame=\"on\"] body {\n  max-width: 480px !important;\n  margin: 0 auto !important;\n  min-height: 100vh !important;\n  background: var(--hkjc-canvas) !important;\n  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 24px 60px rgba(0, 0, 0, 0.45) !important;\n}\n\n/* Hide cluttered desktop & native mobile chrome non-destructively (React nodes stay mounted) */\nhtml[data-hkjc-app-mode=\"on\"] .fMenuTR,\nhtml[data-hkjc-app-mode=\"on\"] .fMenuTR-mobile-con,\nhtml[data-hkjc-app-mode=\"on\"] .topInfoMenu,\nhtml[data-hkjc-app-mode=\"on\"] .topBanner,\nhtml[data-hkjc-app-mode=\"on\"] #topBannerDiv,\nhtml[data-hkjc-app-mode=\"on\"] .topMenu,\nhtml[data-hkjc-app-mode=\"on\"] .leftMenuMain,\nhtml[data-hkjc-app-mode=\"on\"] .footer,\nhtml[data-hkjc-app-mode=\"on\"] .important-notice,\nhtml[data-hkjc-app-mode=\"on\"] div[style*=\"height: 32px\"]:has(.important-notice),\nhtml[data-hkjc-app-mode=\"on\"] .bottom-menu,\nhtml[data-hkjc-app-mode=\"on\"] .fb-bottom-betslip,\nhtml[data-hkjc-app-mode=\"on\"] .is-floating .fb-bottom-betslip {\n  display: none !important;\n}\n\n/* Flatten rigid 1024px/1457px React SPA layout wrappers */\nhtml[data-hkjc-app-mode=\"on\"] #root,\nhtml[data-hkjc-app-mode=\"on\"] #root > .flex,\nhtml[data-hkjc-app-mode=\"on\"] .browserVersion,\nhtml[data-hkjc-app-mode=\"on\"] .isDeviceVersion,\nhtml[data-hkjc-app-mode=\"on\"] .StandardPage-scrollbars,\nhtml[data-hkjc-app-mode=\"on\"] #scrollView,\nhtml[data-hkjc-app-mode=\"on\"] .StandardPage,\nhtml[data-hkjc-app-mode=\"on\"] .main-content,\nhtml[data-hkjc-app-mode=\"on\"] .left-content,\nhtml[data-hkjc-app-mode=\"on\"] .fbMain,\nhtml[data-hkjc-app-mode=\"on\"] .fbMiddle,\nhtml[data-hkjc-app-mode=\"on\"] .rcMiddle,\nhtml[data-hkjc-app-mode=\"on\"] .M6Middel,\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain,\nhtml[data-hkjc-app-mode=\"on\"] .fbOddsTable,\nhtml[data-hkjc-app-mode=\"on\"] #rcOddsTable,\nhtml[data-hkjc-app-mode=\"on\"] .rcOddsTable {\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  margin-left: 0 !important;\n  margin-right: 0 !important;\n  float: none !important;\n  overflow-x: clip !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .StandardPage-scrollbars,\nhtml[data-hkjc-app-mode=\"on\"] #scrollView {\n  position: static !important;\n  height: auto !important;\n  max-height: none !important;\n  overflow-y: visible !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .StandardPage {\n  padding-top: calc(var(--hkjc-top-h) + var(--hkjc-pills-h) + var(--hkjc-safe-top)) !important;\n  padding-bottom: calc(var(--hkjc-bottom-h) + var(--hkjc-action-h) + var(--hkjc-safe-bottom) + 18px) !important;\n  background: var(--hkjc-canvas) !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-search-open=\"true\"] .StandardPage {\n  padding-top: calc(var(--hkjc-top-h) + var(--hkjc-pills-h) + 50px + var(--hkjc-safe-top)) !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-vertical=\"other\"] .StandardPage {\n  padding-top: calc(var(--hkjc-top-h) + var(--hkjc-safe-top) + 6px) !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .StandardPage {\n  padding-top: calc(var(--hkjc-top-h) + var(--hkjc-safe-top)) !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .main-content {\n  display: block !important;\n  padding: 0 6px !important;\n  background: transparent !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-vertical=\"football\"] .main-content {\n  padding: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .left-content {\n  display: block !important;\n  padding: 0 !important;\n  background: transparent !important;\n}\n\n/* Client-side instant filter (CSS-only, never removes React DOM nodes) */\nhtml[data-hkjc-app-mode=\"on\"] [data-hkjc-filter-hidden=\"true\"] {\n  display: none !important;\n}\n\n/* Shared compact section headers */\nhtml[data-hkjc-app-mode=\"on\"] .fbOddsTable > header {\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  box-sizing: border-box !important;\n  background: #ffffff !important;\n  padding: 6px 10px !important;\n  margin: 0 !important;\n  border: none !important;\n  border-bottom: 1px solid #e5e7eb !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .fbOddsTable > header .fbTitle {\n  display: none !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .fbOddsTable > .pagination,\nhtml[data-hkjc-app-mode=\"on\"] #fb_top_pagination {\n  padding: 4px 10px !important;\n  font-size: 12px !important;\n  background: #ffffff !important;\n  margin: 0 !important;\n}\n\n/* Date / tournament filter toolbar matching 3-in-1 App */\nhtml[data-hkjc-app-mode=\"on\"] #date-tourn-selection-sticky,\nhtml[data-hkjc-app-mode=\"on\"] .date-competition-selection {\n  position: static !important;\n  width: 100% !important;\n  min-width: 0 !important;\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  background: transparent !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #date-tourn-selection-sticky > header {\n  width: 100% !important;\n  box-sizing: border-box !important;\n  background: transparent !important;\n  padding: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #date-tourn-selection-sticky .dropdown,\nhtml[data-hkjc-app-mode=\"on\"] #date-tourn-selection-sticky .dropdown *,\nhtml[data-hkjc-app-mode=\"on\"] #date-tourn-selection-sticky button,\nhtml[data-hkjc-app-mode=\"on\"] #date-tourn-selection-sticky button *,\nhtml[data-hkjc-app-mode=\"on\"] #date-tourn-selection-sticky span {\n  white-space: nowrap !important;\n  color: #111827 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #date-tourn-selection-sticky .dropdown-toggle {\n  background: #ffffff !important;\n  border: 1px solid #d1d5db !important;\n  border-radius: 8px !important;\n  min-height: 32px !important;\n  padding: 0 10px !important;\n}\n\n/* =================== FOOTBALL 3-IN-1 COMPACT LIST =================== */\nhtml[data-hkjc-app-mode=\"on\"] .coupon,\nhtml[data-hkjc-app-mode=\"on\"] .coupon-m {\n  width: 100% !important;\n  min-width: 0 !important;\n  box-sizing: border-box !important;\n  border-radius: 10px !important;\n  overflow: hidden !important;\n  margin: 6px 6px 8px !important;\n  width: calc(100% - 12px) !important;\n  border: 1px solid #e5e7eb !important;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04) !important;\n  background: #ffffff !important;\n}\n\n/* Date group gray strip matching official App */\nhtml[data-hkjc-app-mode=\"on\"] .coupon-m > div:first-child,\nhtml[data-hkjc-app-mode=\"on\"] .coupon > .coupon-header {\n  background: #e9ecef !important;\n  color: #1f2937 !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  padding: 6px 10px !important;\n}\n\n/* Compact Horizontal Match Row (4–5 matches visible per 844px iPhone screen) */\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m {\n  position: relative !important;\n  display: flex !important;\n  flex-direction: row !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 4px !important;\n  width: 100% !important;\n  min-width: 0 !important;\n  box-sizing: border-box !important;\n  background: #ffffff !important;\n  border: none !important;\n  border-bottom: 1px solid #eef0f3 !important;\n  border-radius: 0 !important;\n  padding: 8px 6px 8px 10px !important;\n  margin: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m:last-child {\n  border-bottom: none !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .matchInfo {\n  flex: 1 1 auto !important;\n  min-width: 0 !important;\n  width: auto !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 1px !important;\n  padding-right: 4px !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .tourn {\n  display: flex !important;\n  flex-wrap: nowrap !important;\n  align-items: center !important;\n  gap: 4px !important;\n  font-size: 11px !important;\n  color: #6b7280 !important;\n  min-width: 0 !important;\n  line-height: 1.25 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .tourn > div:first-child {\n  font-size: 10px !important;\n  font-weight: 700 !important;\n  color: #475569 !important;\n  background: #f1f5f9 !important;\n  padding: 0 4px !important;\n  border-radius: 4px !important;\n  flex-shrink: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .tournName-m {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 3px !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  min-width: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .tourn_es_icon_m {\n  position: static !important;\n  display: inline-block !important;\n  flex-shrink: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .team {\n  width: 100% !important;\n  min-width: 0 !important;\n  font-size: 14px !important;\n  font-weight: 700 !important;\n  color: #111827 !important;\n  line-height: 1.28 !important;\n  padding: 1px 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .team > div {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: flex-start !important;\n  gap: 1px !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .team > div > span {\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  max-width: 100% !important;\n  display: block !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .clock-row,\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .inplay-clock-con,\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .inplay-clock {\n  width: auto !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: flex-start !important;\n  gap: 4px !important;\n  font-size: 11px !important;\n  color: #6b7280 !important;\n  background: transparent !important;\n  border: none !important;\n  height: auto !important;\n  min-height: 0 !important;\n  padding: 0 !important;\n  margin-top: 1px !important;\n}\n\n/* Right side 3 vertical odds + checkbox columns matching Image 5 */\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .odds,\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .odds.collaspse {\n  flex: 0 0 auto !important;\n  display: flex !important;\n  flex-direction: row !important;\n  flex-wrap: nowrap !important;\n  align-items: center !important;\n  gap: 3px !important;\n  width: auto !important;\n  min-width: 0 !important;\n  padding: 0 !important;\n  border: none !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .oddsCheckboxGrid {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 4px !important;\n  width: 52px !important;\n  min-width: 48px !important;\n  min-height: 54px !important;\n  padding: 4px 2px !important;\n  border: none !important;\n  border-radius: 8px !important;\n  background: transparent !important;\n  box-sizing: border-box !important;\n  cursor: pointer !important;\n  transition: background 0.12s ease !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .oddsCheckboxGrid:has(input:checked) {\n  background: var(--hkjc-accent-soft) !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .oddsValueM,\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .oddsValueM .oddsColor {\n  font-size: 13.5px !important;\n  font-weight: 700 !important;\n  color: #111827 !important;\n  line-height: 1.15 !important;\n  white-space: nowrap !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .oddsCheckboxGrid:has(input:checked) .oddsColor {\n  color: #007d37 !important;\n}\n\n/* Inline compact stats / H2H icon at far right of match row */\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .image-H2H,\nhtml[data-hkjc-app-mode=\"on\"] .match-row-m .image-H2H-item {\n  flex: 0 0 24px !important;\n  width: 24px !important;\n  height: 36px !important;\n  min-height: 36px !important;\n  position: static !important;\n  border-radius: 6px !important;\n  background-color: transparent !important;\n  opacity: 0.78 !important;\n  margin: 0 !important;\n}\n\n/* Crisp rounded square checkboxes matching 3-in-1 App */\nhtml[data-hkjc-app-mode=\"on\"] .checkbox-container.size-20 {\n  min-width: 24px !important;\n  min-height: 24px !important;\n  width: 24px !important;\n  height: 24px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  flex-shrink: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .checkbox-container.size-20 span {\n  border-radius: 5px !important;\n}\n\n/* Compact density option */\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-compact=\"on\"] .match-row-m {\n  padding: 5px 4px 5px 8px !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-compact=\"on\"] .match-row-m .team {\n  font-size: 13px !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-compact=\"on\"] .match-row-m .oddsCheckboxGrid {\n  min-height: 46px !important;\n  width: 48px !important;\n}\n\n/* Desktop Football card (.match-row-container) fallback */\nhtml[data-hkjc-app-mode=\"on\"] .match-row-container {\n  width: 100% !important;\n  min-width: 0 !important;\n  box-sizing: border-box !important;\n  background: #ffffff !important;\n  border-bottom: 1px solid #eef0f3 !important;\n  padding: 8px 10px !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row {\n  display: flex !important;\n  flex-wrap: wrap !important;\n  align-items: center !important;\n  gap: 6px !important;\n  width: 100% !important;\n  min-width: 0 !important;\n  height: auto !important;\n  border: none !important;\n  background: transparent !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row .right-border {\n  border-right: none !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row .team {\n  flex: 1 0 100% !important;\n  font-size: 14px !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row .odds {\n  flex: 1 1 0 !important;\n  min-width: 82px !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .match-row .oddsCheckboxGrid {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  min-height: 42px !important;\n  padding: 6px 10px !important;\n  border-radius: 8px !important;\n  border: 1px solid #d1d5db !important;\n  background: #f9fafb !important;\n}\n\n/* Mix-All-Up (/ch/football/mixallup) */\nhtml[data-hkjc-app-mode=\"on\"] .allup-next {\n  position: sticky !important;\n  bottom: calc(var(--hkjc-bottom-h) + var(--hkjc-action-h) + var(--hkjc-safe-bottom)) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 8px !important;\n  padding: 8px 12px !important;\n  background: #eef8f0 !important;\n  border-top: 1px solid #bbf7d0 !important;\n  font-size: 13px !important;\n  font-weight: 700 !important;\n  z-index: 50 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .allup-next .btnNext {\n  min-height: 36px !important;\n  padding: 0 16px !important;\n  border-radius: 999px !important;\n  background: #009944 !important;\n  color: #ffffff !important;\n  font-weight: 700 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n}\n\n/* Mix-All-Up Step 2 (MIXALLUP_DETAIL): keep A/B/C bar accessible, auto 全選 label, fix Match-3 lockup */\nhtml[data-hkjc-app-mode=\"on\"] section.MIXALLUP_DETAIL {\n  padding-bottom: calc(var(--hkjc-bottom-h) + var(--hkjc-action-h) + 220px + var(--hkjc-safe-bottom)) !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .mixallup-detail-calculator .sticky-outer-wrapper {\n  position: sticky !important;\n  top: calc(var(--hkjc-top-h) + var(--hkjc-pills-h) + var(--hkjc-safe-top)) !important;\n  z-index: 120 !important;\n  background: #ffffff !important;\n  border-bottom: 1px solid #e5e7eb !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .mixallup-detail-calculator .sticky-inner-wrapper {\n  position: static !important;\n  transform: none !important;\n  background: #ffffff !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .mixallup-detail-calculator .matches {\n  display: flex !important;\n  flex-wrap: nowrap !important;\n  overflow-x: auto !important;\n  -webkit-overflow-scrolling: touch !important;\n  gap: 6px !important;\n  padding: 6px 8px !important;\n  background: #f8fafc !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .mixallup-detail-calculator .matches .match {\n  flex: 1 0 auto !important;\n  min-width: 108px !important;\n  border-radius: 10px !important;\n  border: 1.5px solid #cbd5e1 !important;\n  background: #ffffff !important;\n  padding: 6px 8px !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .mixallup-detail-calculator .matches .match.selected-match {\n  border-color: #009944 !important;\n  background: #eef8f0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .mixallup-detail-calculator .matches .match-tick.selected {\n  background-color: #00a651 !important;\n  border-radius: 999px !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-mixallup-all=\"true\"] .selected-betType-text {\n  font-size: 0 !important;\n  line-height: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-mixallup-all=\"true\"] .selected-betType-text::after {\n  content: \"全選（全部投注種類）\";\n  font-size: 14px !important;\n  line-height: 1.3 !important;\n  font-weight: 700 !important;\n  color: #007d37 !important;\n}\n\n/* Position native calculator panel cleanly ABOVE our action strip + 6-tab bar (no Match-3 blocking!) */\nhtml[data-hkjc-app-mode=\"on\"] .allup-cal-panel-set.sticky-bottom.show {\n  position: fixed !important;\n  left: 0 !important;\n  right: 0 !important;\n  bottom: calc(var(--hkjc-bottom-h) + var(--hkjc-action-h) + var(--hkjc-safe-bottom)) !important;\n  z-index: 150 !important;\n  background: #ffffff !important;\n  border-top: 1px solid #d1d5db !important;\n  box-shadow: 0 -4px 16px rgba(15, 23, 42, 0.12) !important;\n  padding: 8px 10px !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-desktop-frame=\"on\"] .allup-cal-panel-set.sticky-bottom.show {\n  left: 50% !important;\n  right: auto !important;\n  width: 480px !important;\n  margin-left: -240px !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .allup-cal-panel-set .allup-cal-panel-btn .AddToSlip {\n  min-height: 36px !important;\n  border-radius: 999px !important;\n  font-weight: 700 !important;\n}\n\n/* =================== FOOTBALL MATCH DETAIL (所有賠率 — Images 2–4) =================== */\nhtml[data-hkjc-app-mode=\"on\"] .match-info {\n  width: 100% !important;\n  min-width: 0 !important;\n  box-sizing: border-box !important;\n  background: #eef8f0 !important;\n  padding: 10px 12px !important;\n  margin: 0 !important;\n  border: none !important;\n  border-bottom: 1px solid #d1fae5 !important;\n  border-radius: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #FBMatchType_Section,\nhtml[data-hkjc-app-mode=\"on\"] .FBMatchTypeTabContainer {\n  display: flex !important;\n  flex-wrap: nowrap !important;\n  overflow-x: auto !important;\n  -webkit-overflow-scrolling: touch !important;\n  scrollbar-width: none !important;\n  gap: 2px !important;\n  padding: 0 6px !important;\n  margin: 0 !important;\n  background: #ffffff !important;\n  border-bottom: 1px solid #e5e7eb !important;\n  width: 100% !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #FBMatchType_Section::-webkit-scrollbar,\nhtml[data-hkjc-app-mode=\"on\"] .FBMatchTypeTabContainer::-webkit-scrollbar {\n  display: none !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .FBMatchTypeTab {\n  flex: 1 0 auto !important;\n  min-height: 40px !important;\n  padding: 0 12px !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  border: none !important;\n  border-bottom: 3px solid transparent !important;\n  white-space: nowrap !important;\n  font-size: 13.5px !important;\n  font-weight: 600 !important;\n  color: #374151 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .FBMatchTypeTab.active {\n  color: #007d37 !important;\n  font-weight: 700 !important;\n  border-bottom-color: #fecf13 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .coupon {\n  margin: 8px 8px 0 !important;\n  width: calc(100% - 16px) !important;\n  border-radius: 10px !important;\n  border: 1px solid #e5e7eb !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .coupon > header,\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .coupon > header *,\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .coupon > div:first-child,\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .coupon > div:first-child *,\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .coupon-header,\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .coupon-header *,\nhtml[data-hkjc-app-mode=\"on\"] .coupon-m .desc,\nhtml[data-hkjc-app-mode=\"on\"] .coupon-m .desc *,\nhtml[data-hkjc-app-mode=\"on\"] .coupon-m .desc-title {\n  color: #1f2937 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .coupon > header,\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .coupon > div:first-child,\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .coupon-header {\n  background: #e9ecef !important;\n  font-weight: 700 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-allup-open=\"true\"] #betslip-container,\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-allup-open=\"true\"][data-hkjc-betslip-open=\"true\"] #betslip-container {\n  display: none !important;\n  visibility: hidden !important;\n  pointer-events: none !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-match-detail=\"true\"] .oddsCheckboxGrid {\n  display: flex !important;\n  flex-direction: row !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 6px !important;\n  min-height: 44px !important;\n  padding: 6px 10px !important;\n  width: auto !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .crsTable,\nhtml[data-hkjc-app-mode=\"on\"] .sgaTable,\nhtml[data-hkjc-app-mode=\"on\"] .oddsHAD,\nhtml[data-hkjc-app-mode=\"on\"] .oddsFHA,\nhtml[data-hkjc-app-mode=\"on\"] .oddsHHA,\nhtml[data-hkjc-app-mode=\"on\"] .oddsFTS,\nhtml[data-hkjc-app-mode=\"on\"] .oddsTTG,\nhtml[data-hkjc-app-mode=\"on\"] .oddsOOE,\nhtml[data-hkjc-app-mode=\"on\"] .oddsHFT {\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  overflow-x: auto !important;\n  box-sizing: border-box !important;\n}\n\n/* =================== RACING CARDS & TABLES =================== */\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-vertical=\"racing\"] .StandardPage {\n  margin-top: 0 !important;\n  padding-top: calc(var(--hkjc-top-h) + var(--hkjc-pills-h) + var(--hkjc-safe-top) + 12px) !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .rcMain,\nhtml[data-hkjc-app-mode=\"on\"] .rcMiddle,\nhtml[data-hkjc-app-mode=\"on\"] #rcOddsTable,\nhtml[data-hkjc-app-mode=\"on\"] .rcOddsTable,\nhtml[data-hkjc-app-mode=\"on\"] .rcOddsTable > header {\n  margin-top: 0 !important;\n  top: auto !important;\n  position: static !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .rcOddsTable .sticky-outer-wrapper,\nhtml[data-hkjc-app-mode=\"on\"] .rcOddsTable .sticky-inner-wrapper {\n  position: static !important;\n  height: auto !important;\n  transform: none !important;\n  z-index: auto !important;\n  margin-top: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .rcOddsTable > header {\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  box-sizing: border-box !important;\n  border-radius: 12px !important;\n  background: var(--hkjc-surface) !important;\n  padding: 10px 12px !important;\n  margin-bottom: 10px !important;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08) !important;\n  border: 1px solid var(--hkjc-border) !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .meeting-button {\n  position: static !important;\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  height: auto !important;\n  min-height: 0 !important;\n  overflow: visible !important;\n  background: var(--hkjc-surface) !important;\n  border-radius: 12px !important;\n  padding: 12px 10px 10px !important;\n  margin-bottom: 10px !important;\n  border: 1px solid var(--hkjc-border) !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .meeting-button .slider-container-venue,\nhtml[data-hkjc-app-mode=\"on\"] .meeting-button .raceNoSliderCon,\nhtml[data-hkjc-app-mode=\"on\"] .meeting-button .venue-list,\nhtml[data-hkjc-app-mode=\"on\"] .meeting-button .raceNoSlider {\n  overflow-y: visible !important;\n  height: auto !important;\n  min-height: 44px !important;\n  align-items: center !important;\n  margin-top: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .venue-list,\nhtml[data-hkjc-app-mode=\"on\"] .raceNoSlider {\n  display: flex !important;\n  flex-wrap: nowrap !important;\n  overflow-x: auto !important;\n  -webkit-overflow-scrolling: touch !important;\n  scrollbar-width: none !important;\n  gap: 8px !important;\n  padding: 4px 0 !important;\n  width: 100% !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .race-no-item {\n  flex: 0 0 auto !important;\n  min-width: 40px !important;\n  min-height: 40px !important;\n  border-radius: 999px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  font-weight: 700 !important;\n  font-size: 14px !important;\n  border: 1px solid #cbd5e1 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .race-no-item.active {\n  background: var(--hkjc-accent) !important;\n  border-color: var(--hkjc-accent) !important;\n  color: #ffffff !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] table.rc-odds-table {\n  width: 100% !important;\n  min-width: 0 !important;\n  border-collapse: collapse !important;\n  background: var(--hkjc-surface) !important;\n  border-radius: 12px !important;\n  overflow: hidden !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] tr.rc-odds-row td {\n  padding: 8px 4px !important;\n  vertical-align: middle !important;\n  font-size: 13px !important;\n  border-bottom: 1px solid #f1f5f9 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] tr.rc-odds-row td.rc-odds {\n  min-width: 52px !important;\n  min-height: 44px !important;\n  text-align: center !important;\n  border-radius: 8px !important;\n  cursor: pointer !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] tr.rc-odds-row td.rc-odds:has(input:checked) {\n  background: var(--hkjc-accent-soft) !important;\n  box-shadow: inset 0 0 0 1.5px var(--hkjc-accent) !important;\n}\n\n/* =================== MARK SIX CARDS & BALLS =================== */\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain,\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain .M6Middel,\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain section,\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain .marksix-single-middle,\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain .marksix-multiple-middle,\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain .marksix-banker-middle,\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain [class*=\"marksix-\"][class*=\"-middle\"],\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain .next-draw-table-container,\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain .single-select-table,\nhtml[data-hkjc-app-mode=\"on\"] .ball-panel-table-container,\nhtml[data-hkjc-app-mode=\"on\"] #ball-panel-table-container {\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  margin-left: 0 !important;\n  margin-right: 0 !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain {\n  padding-left: 0 !important;\n  padding-right: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .next-draw-table-container {\n  border-radius: 12px !important;\n  background: var(--hkjc-surface) !important;\n  padding: 12px !important;\n  margin-bottom: 10px !important;\n  border: 1px solid var(--hkjc-border) !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .next-draw-table-header {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 10px !important;\n  width: 100% !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .next-draw-table-estAmount {\n  background: #fff5f5 !important;\n  border: 1px solid #fecaca !important;\n  border-radius: 10px !important;\n  padding: 10px !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .ball-panel-table-container,\nhtml[data-hkjc-app-mode=\"on\"] #ball-panel-table-container {\n  overflow-x: hidden !important;\n  background: var(--hkjc-surface) !important;\n  border-radius: 12px !important;\n  padding: 10px 8px !important;\n  border: 1px solid var(--hkjc-border) !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #ball-panel-table,\nhtml[data-hkjc-app-mode=\"on\"] .ball-panel-table {\n  width: 100% !important;\n  max-width: 100% !important;\n  min-width: 0 !important;\n  display: grid !important;\n  grid-template-columns: repeat(7, minmax(0, 1fr)) !important;\n  gap: 4px !important;\n  margin: 0 auto !important;\n  padding: 0 !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #ball-panel-table .table-row {\n  display: contents !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #ball-panel-table .table-cell {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 100% !important;\n  min-width: 0 !important;\n  height: auto !important;\n  padding: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .red-ball,\nhtml[data-hkjc-app-mode=\"on\"] .blue-ball,\nhtml[data-hkjc-app-mode=\"on\"] .green-ball {\n  width: 100% !important;\n  max-width: 38px !important;\n  min-width: 32px !important;\n  aspect-ratio: 1 / 1 !important;\n  height: auto !important;\n  font-size: 14px !important;\n  font-weight: 700 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  border-radius: 999px !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain .sticky-outer-wrapper,\nhtml[data-hkjc-app-mode=\"on\"] .marksixMain .sticky-inner-wrapper {\n  position: static !important;\n  height: auto !important;\n  transform: none !important;\n}\n\n/* =================== BETSLIP & LOGIN BOTTOM SHEET (iOS WebKit-Safe!) =================== */\n/* Strictly target real #betslip-container, NEVER empty .betslip-container.reset spacers */\nhtml[data-hkjc-app-mode=\"on\"] .betslip-container.reset {\n  display: none !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #betslip-container {\n  position: fixed !important;\n  left: 0 !important;\n  right: 0 !important;\n  bottom: 0 !important;\n  top: auto !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  height: calc(86dvh - 48px) !important;\n  max-height: calc(86dvh - 48px) !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  background: #e7e7e7 !important;\n  border-radius: 0 !important;\n  box-shadow: 0 -10px 40px rgba(15, 23, 42, 0.35) !important;\n  z-index: 2147483002 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  overflow: hidden !important;\n  transform: translateY(110%) !important;\n  opacity: 0 !important;\n  pointer-events: none !important;\n  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.18s ease !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-desktop-frame=\"on\"] #betslip-container {\n  left: 50% !important;\n  right: auto !important;\n  width: 480px !important;\n  max-width: 480px !important;\n  margin-left: -240px !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-betslip-open=\"true\"] #betslip-container {\n  display: flex !important;\n  visibility: visible !important;\n  transform: translateY(0) !important;\n  opacity: 1 !important;\n  pointer-events: auto !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-betslip-open=\"true\"] #betslip-over-lay {\n  display: none !important;\n}\n\n/* Definite height flex column so inner scrollView NEVER collapses to 0px on iOS Safari WebKit */\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-betslip-open=\"true\"] #betslip-container #divBetSlipNormal {\n  display: flex !important;\n  flex-direction: column !important;\n  visibility: visible !important;\n  position: static !important;\n  top: 0 !important;\n  float: none !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  height: 100% !important;\n  min-height: 0 !important;\n  max-height: 100% !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  transform: none !important;\n  opacity: 1 !important;\n  overflow: hidden !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-betslip-open=\"true\"] #betslip-container #login {\n  display: block !important;\n  visibility: visible !important;\n  position: relative !important;\n  flex-shrink: 0 !important;\n  height: auto !important;\n  min-height: 0 !important;\n  opacity: 1 !important;\n  border-radius: 0 !important;\n  padding: 10px 12px !important;\n  box-sizing: border-box !important;\n}\n\n/* Flatten react-custom-scrollbars inside .betSlipScrollBars so .bet-line items ALWAYS render & scroll */\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-betslip-open=\"true\"] #betslip-container .betSlipScrollBars {\n  display: block !important;\n  flex: 1 1 0% !important;\n  min-height: 160px !important;\n  height: auto !important;\n  overflow-y: auto !important;\n  overflow-x: hidden !important;\n  -webkit-overflow-scrolling: touch !important;\n  background: #f2f4f7 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-betslip-open=\"true\"] #betslip-container .betSlipScrollBars > div {\n  position: static !important;\n  height: auto !important;\n  min-height: 100% !important;\n  overflow: visible !important;\n  width: 100% !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-betslip-open=\"true\"] #betslip-container [data-testid=\"bet_placeBetList_scrollView\"] {\n  position: static !important;\n  inset: auto !important;\n  height: auto !important;\n  min-height: 120px !important;\n  overflow: visible !important;\n  margin: 0 !important;\n  padding: 8px 10px 20px !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-betslip-open=\"true\"] #betslip-container #betslip-panel {\n  display: block !important;\n  visibility: visible !important;\n  position: static !important;\n  height: auto !important;\n  min-height: 120px !important;\n  overflow: visible !important;\n  padding-bottom: 16px !important;\n}\n\n/* Crisp 3-in-1 style bet line cards inside #betslip-panel */\nhtml[data-hkjc-app-mode=\"on\"] #betslip-panel .bet-line {\n  display: block !important;\n  visibility: visible !important;\n  background: #ffffff !important;\n  border-radius: 10px !important;\n  padding: 10px 12px !important;\n  margin: 0 0 8px 0 !important;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08) !important;\n  color: #111827 !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #betslip-panel .fb-bet-line {\n  border-left: 4px solid #009944 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] #betslip-panel .rc-bet-line {\n  border-left: 4px solid #122c68 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-betslip-open=\"true\"] #betslip-container .control {\n  flex-shrink: 0 !important;\n  border-radius: 0 !important;\n  padding: 10px 12px calc(12px + var(--hkjc-safe-bottom)) !important;\n  background: #ffffff !important;\n  border-top: 1px solid #e5e7eb !important;\n  margin-top: 0 !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"][data-hkjc-betslip-open=\"true\"] body {\n  overflow: hidden !important;\n}\n\n/* Native HKJC Login & Stake Inputs: 16px prevents iOS Safari auto-zoom on focus */\nhtml[data-hkjc-app-mode=\"on\"] input#login-account-input,\nhtml[data-hkjc-app-mode=\"on\"] input#login-password-input,\nhtml[data-hkjc-app-mode=\"on\"] #divBetSlipNormal input[type=\"text\"],\nhtml[data-hkjc-app-mode=\"on\"] #divBetSlipNormal input[type=\"password\"],\nhtml[data-hkjc-app-mode=\"on\"] #divBetSlipNormal input[type=\"number\"] {\n  font-size: 16px !important;\n  min-height: 40px !important;\n  border-radius: 8px !important;\n  box-sizing: border-box !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] div.signIn.cta_yellow,\nhtml[data-hkjc-app-mode=\"on\"] button[data-testid=\"bet_placeBet_button\"],\nhtml[data-hkjc-app-mode=\"on\"] button[data-testid=\"bet_clean_button\"] {\n  min-height: 44px !important;\n  border-radius: 10px !important;\n  font-size: 15px !important;\n  font-weight: 700 !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n}\n\nhtml[data-hkjc-app-mode=\"on\"] .left-content img {\n  max-width: 100% !important;\n  height: auto !important;\n}\n\nhkjc-app-shell {\n  all: initial;\n  position: fixed;\n  z-index: 2147483000;\n  pointer-events: none;\n  inset: 0;\n  display: block;\n}\n";
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const target = document.head || document.documentElement;
    if (!target) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS_TEXT;
    target.appendChild(style);
  }
  injectStyle();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectStyle, { once: true });
  }
})();
/* HKJC 3-in-1 App Mode Extension — Generated content.js (zero external deps) */
(function () {
  "use strict";

  /* --- src/shared/routes.js --- */
const HKJC_THEMES = {
  football: {
    id: "football",
    primary: "#009944",
    primaryDark: "#007d37",
    accent: "#00a651",
    accentSoft: "#eef8f0",
    gold: "#fecf13",
    labelZh: "足球",
    labelEn: "Football",
    titleZh: "足智彩",
    titleEn: "Football",
  },
  racing: {
    id: "racing",
    primary: "#122c68",
    primaryDark: "#0c1e4a",
    accent: "#173e96",
    accentSoft: "#e8eefb",
    gold: "#fecf13",
    labelZh: "賽馬",
    labelEn: "Racing",
    titleZh: "HKJC 賽馬",
    titleEn: "HKJC Racing",
  },
  marksix: {
    id: "marksix",
    primary: "#d62d2d",
    primaryDark: "#a81f1f",
    accent: "#d62d2d",
    accentSoft: "#fdecec",
    gold: "#fecf13",
    labelZh: "六合彩",
    labelEn: "Mark Six",
    titleZh: "HKJC 六合彩",
    titleEn: "HKJC Mark Six",
  },
  other: {
    id: "other",
    primary: "#003c84",
    primaryDark: "#00295c",
    accent: "#fecf13",
    accentSoft: "#eef4fc",
    gold: "#fecf13",
    labelZh: "投注",
    labelEn: "HKJC",
    titleZh: "HKJC 投注",
    titleEn: "HKJC Betting",
  },
};
function parseHkjcRoute(pathname) {
  const raw = String(pathname || "/").split("?")[0].split("#")[0];
  const segments = raw.split("/").filter(Boolean);
  const first = (segments[0] || "").toLowerCase();

  let lang = "ch";
  let offset = 0;
  if (first === "ch" || first === "en") {
    lang = first;
    offset = 1;
  }

  const verticalRaw = (segments[offset] || "").toLowerCase();
  const section = (segments[offset + 1] || "home").toLowerCase();
  const detailSegment = segments[offset + 2] || "";

  let vertical = "other";
  if (verticalRaw === "football") {
    vertical = "football";
  } else if (verticalRaw === "racing") {
    vertical = "racing";
  } else if (verticalRaw === "marksix") {
    vertical = "marksix";
  }

  const isMatchDetail =
    vertical === "football" && section === "allodds" && Boolean(detailSegment);
  const isMixAllUp = vertical === "football" && section === "mixallup";
  const isInPlay = vertical === "football" && section === "inplay";
  const isCashOut = vertical === "football" && section === "cashout";

  return {
    vertical,
    lang,
    section,
    matchId: isMatchDetail ? detailSegment : null,
    isMatchDetail,
    isMixAllUp,
    isInPlay,
    isCashOut,
    pathname: raw,
  };
}
function getVerticalHomePath(vertical, lang = "ch") {
  const safeLang = lang === "en" ? "en" : "ch";
  if (vertical === "racing") return `/${safeLang}/racing/home`;
  if (vertical === "marksix") return `/${safeLang}/marksix`;
  return `/${safeLang}/football/home`;
}
function getThemeForVertical(vertical) {
  return HKJC_THEMES[vertical] || HKJC_THEMES.other;
}
function shouldEnableAppMode({
  mode = "auto",
  viewportWidth = 1024,
  isCoarsePointer = false,
  userAgent = "",
} = {}) {
  if (mode === "always") return true;
  if (mode === "off") return false;
  if (viewportWidth <= 900) return true;
  if (isCoarsePointer) return true;
  return /iPhone|iPad|iPod|Android|Mobile/i.test(String(userAgent || ""));
}

  /* --- src/shared/allup-math.js --- */
const ALLUP_FORMULAS = {
  2: ["2X1", "2X3"],
  3: ["3X1", "3X3", "3X4", "3X6", "3X7"],
  4: ["4X1", "4X4", "4X5", "4X6", "4X10", "4X11", "4X14", "4X15"],
  5: ["5X1", "5X5", "5X6", "5X10", "5X15", "5X16", "5X20", "5X25", "5X26", "5X30", "5X31"],
  6: [
    "6X1", "6X6", "6X7", "6X15", "6X20", "6X21", "6X22",
    "6X35", "6X41", "6X42", "6X50", "6X56", "6X57", "6X62", "6X63",
  ],
};

// Exact HKJC All-Up component leg sizes for every standard formula
const ALLUP_FORMULA_SIZES = {
  "2X1": [2],
  "2X3": [1, 2],

  "3X1": [3],
  "3X3": [2],
  "3X4": [2, 3],
  "3X6": [1, 2],
  "3X7": [1, 2, 3],

  "4X1": [4],
  "4X4": [3],
  "4X5": [3, 4],
  "4X6": [2],
  "4X10": [2, 3],
  "4X11": [2, 3, 4],
  "4X14": [1, 2, 3],
  "4X15": [1, 2, 3, 4],

  "5X1": [5],
  "5X5": [4],
  "5X6": [4, 5],
  "5X10": [2],
  "5X15": [1, 2],
  "5X16": [3, 4, 5],
  "5X20": [2, 3],
  "5X25": [1, 2, 3],
  "5X26": [2, 3, 4, 5],
  "5X30": [1, 2, 3, 4],
  "5X31": [1, 2, 3, 4, 5],

  "6X1": [6],
  "6X6": [5],
  "6X7": [5, 6],
  "6X15": [2],
  "6X20": [3],
  "6X21": [1, 2],
  "6X22": [4, 5, 6],
  "6X35": [2, 3],
  "6X41": [1, 2, 3],
  "6X42": [3, 4, 5, 6],
  "6X50": [2, 3, 4],
  "6X56": [1, 2, 3, 4],
  "6X57": [2, 3, 4, 5, 6],
  "6X62": [1, 2, 3, 4, 5],
  "6X63": [1, 2, 3, 4, 5, 6],
};
function getAvailableFormulas(legCount) {
  const n = Math.floor(Number(legCount) || 0);
  if (n < 2) return [];
  const capped = Math.min(n, 6);
  return (ALLUP_FORMULAS[capped] || []).slice();
}
function getFormulaSizes(formula) {
  const key = String(formula || "").toUpperCase().trim();
  return ALLUP_FORMULA_SIZES[key] ? ALLUP_FORMULA_SIZES[key].slice() : [];
}

function roundMoney(val) {
  return Math.round((Number(val) + Number.EPSILON) * 100) / 100;
}

function combineProducts(odds, k, start, currentProd, out) {
  if (k === 0) {
    out.push(currentProd);
    return;
  }
  for (let i = start; i <= odds.length - k; i += 1) {
    combineProducts(odds, k - 1, i + 1, currentProd * odds[i], out);
  }
}
function calculateAllUp({ oddsList = [], formula = "", unitStake = 0 } = {}) {
  const cleanOdds = oddsList
    .map((v) => Number(v))
    .filter((v) => Number.isFinite(v) && v > 0);
  const stake = Number(unitStake);
  const safeStake = Number.isFinite(stake) && stake > 0 ? stake : 0;
  const sizes = getFormulaSizes(formula);

  if (cleanOdds.length < 2 || sizes.length === 0) {
    return {
      formula: String(formula || ""),
      legCount: cleanOdds.length,
      betCount: 0,
      totalStake: 0,
      maxPayout: 0,
      maxNetReturn: 0,
    };
  }

  const maxNeeded = Math.max(...sizes);
  if (cleanOdds.length < maxNeeded) {
    return {
      formula: String(formula || ""),
      legCount: cleanOdds.length,
      betCount: 0,
      totalStake: 0,
      maxPayout: 0,
      maxNetReturn: 0,
    };
  }

  const products = [];
  for (const k of sizes) {
    combineProducts(cleanOdds, k, 0, 1, products);
  }

  const betCount = products.length;
  const totalStake = roundMoney(betCount * safeStake);
  let maxPayout = 0;
  if (safeStake > 0) {
    for (const prod of products) {
      maxPayout += prod * safeStake;
    }
    maxPayout = roundMoney(maxPayout);
  }
  const maxNetReturn = safeStake > 0 ? roundMoney(maxPayout - totalStake) : 0;

  return {
    formula: String(formula || "").toUpperCase(),
    legCount: cleanOdds.length,
    betCount,
    totalStake,
    maxPayout,
    maxNetReturn,
  };
}
function formatHkDollar(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return "--";
  return (
    "$" +
    num.toLocaleString("en-HK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

  /* --- src/shared/storage.js --- */
const HKJC_SETTINGS_KEY = "hkjc_app_mode_settings_v1";
const HKJC_DEFAULT_SETTINGS = {
  mode: "auto",
  compactCards: false,
  showNoticePill: true,
};
function getExtensionApi() {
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
function normalizeSettings(raw) {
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
function readSettingsSyncFallback() {
  try {
    if (typeof localStorage === "undefined") return { ...HKJC_DEFAULT_SETTINGS };
    const text = localStorage.getItem(HKJC_SETTINGS_KEY);
    if (!text) return { ...HKJC_DEFAULT_SETTINGS };
    return normalizeSettings(JSON.parse(text));
  } catch {
    return { ...HKJC_DEFAULT_SETTINGS };
  }
}
function writeSettingsSyncFallback(settings) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(HKJC_SETTINGS_KEY, JSON.stringify(settings));
    }
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}
async function loadSettings() {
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
async function saveSettings(patch) {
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

  /* --- src/shared/dom-bridge.js --- */
const FORBIDDEN_CLICK_PATTERN =
  /bet_placeBet_button|signIn|login-password|login-account/i;

function cleanText(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .trim();
}
function isElementVisible(el) {
  if (!el) return false;
  if (el.hidden) return false;
  if (el.style && (el.style.display === "none" || el.style.visibility === "hidden")) {
    return false;
  }
  return true;
}
function readLeftMenuItems(doc, vertical = "other", lang = "ch") {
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
function readTopSubMenuItems(doc) {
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
function autoSelectAllMixAllUpPools(doc) {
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
function readMixAllUpDetailState(doc) {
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
function readBetslipSummary(doc) {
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
function readNoticeText(doc) {
  if (!doc || typeof doc.querySelector !== "function") return "";
  const notice = doc.querySelector("div.important-notice");
  if (!notice) return "";
  const text = cleanText(notice.textContent).replace(/\s*詳情\s*$/u, "");
  return text.slice(0, 140);
}
function readCurrentLanguage(doc, pathname = "/") {
  if (doc && typeof doc.querySelector === "function") {
    const langBtn = doc.querySelector(".topMenuLang");
    const txt = cleanText(langBtn ? langBtn.textContent : "").toLowerCase();
    // Toggle button shows the OTHER language; if button says "eng", page is currently "ch"
    if (txt === "eng" || txt === "en") return "ch";
    if (txt === "繁" || txt === "中" || txt === "中文") return "en";
  }
  return String(pathname).toLowerCase().startsWith("/en") ? "en" : "ch";
}
function triggerNativeSelector(doc, selector) {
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
function triggerNativeTab(doc, vertical, lang = "ch") {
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
function applyClientFilter(doc, { vertical = "football", query = "", inplayOnly = false } = {}) {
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
function clearClientFilter(doc) {
  if (!doc || typeof doc.querySelectorAll !== "function") return;
  const hiddenRows = doc.querySelectorAll("[data-hkjc-filter-hidden]");
  for (const row of hiddenRows) {
    row.removeAttribute("data-hkjc-filter-hidden");
  }
}
function readLastUpdateText(doc) {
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
function triggerRealAddToSlip(doc) {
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
function readBetslipLegs(doc) {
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
async function applyNativeBetslipAllUp(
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
const PENDING_ALLUP_KEY = "hkjc_pending_allup_v2";
const PENDING_ALLUP_TTL_MS = 90 * 1000;
function savePendingAllUp({ frontIds = [], formula = "", unitStake = 0 } = {}) {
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
function consumePendingAllUp() {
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
function applyPendingMixAllUp(doc, pending) {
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

  /* --- src/content/shell-ui.js --- */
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
function createAppShell({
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

  /* --- src/content/main.js --- */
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
})();
