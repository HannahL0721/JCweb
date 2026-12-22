# HKJC 3-in-1 App 模式瀏覽器擴充套件（Chrome MV3 + Safari Web Extension）

專為 `https://bet.hkjc.com`（**足球、賽馬、六合彩**）打造的跨瀏覽器 Manifest V3 擴充套件。透過**非破壞性 CSS 版面重構**與**Shadow DOM 隔離式 App 導覽外殼**，在不改動 HKJC 原生登入認證與投注確認安全流程的前提下，將手機網頁升級為貼近 **HKJC 3-in-1 App** 視覺與手感的行動介面。

> **一頁式下載安裝官網（GitHub Pages）**：https://hannahl0721.github.io/JCweb/
>
> **GitHub 專案位址**：https://github.com/HannahL0721/JCweb
>
> **新手直接睇呢份圖解級白話指引**：[INSTALL_GUIDE_BEGINNER.md](INSTALL_GUIDE_BEGINNER.md)（涵蓋 iPhone Safari 免 Xcode 安裝、Android ZIP / Tampermonkey 匯入、常見問題排解）。
>
> **重要平台說明**：官方手機版 Google Chrome（iOS / Android）不支援安裝瀏覽器擴充套件；請於 **iOS/macOS Safari**（免費 Userscripts / Stay 載入 `hkjc-app-mode.user.js`，支援 `@updateURL` 自動更新）或支援擴充套件的瀏覽器（Android **Firefox / Edge + Tampermonkey** 或 **Mises / Kiwi / Lemur** 匯入 `hkjc-chrome.zip`；桌面 **Chrome / Edge** 載入 `dist/chrome/`）使用。

---

## 核心功能

- **全站 App 化**：覆蓋足球（首頁、即場、主客和、單場所有賠率）、賽馬（排位表、獨贏/位置、場次膠囊列）及六合彩（攪珠資訊卡、1–49 號碼網格）。
- **官方 3-in-1 App 視覺與「過關易」體驗**：
  - 足球翠綠 `#009944` 頂欄、4 格底線子分頁（所有賽事｜即場賽事｜過關｜派彩快）、緊湊橫排一屏 4–5 場賽事。
  - 底部白條（更新時間／過關進度＋`過關易`＋黃色`加入注項`）＋ **6-Tab 底部導覽列**：`足球` ｜ `過關` ｜ `賽馬` ｜ `六合彩` ｜ `投注區` ｜ `意見`（Telegram `@r4e954`）。
  - 內置 **「過關易」** 組合試算與原生投注單過關引擎（支援 `2X1`–`6X63` 公式選擇器、黃色快捷金額鍵盤，並於生成過關後自動移除重複單場注項）。
  - 過關分頁（`MIXALLUP_DETAIL`）自動預設「全選」投注種類，跨場記住 A/B/C 選擇並即時更新底部 `加入注項 (數量)`。
  - **WebKit / iOS Safari 安全修正**：攤平 `react-custom-scrollbars` 內層捲動容器，徹底解決 iPhone Safari 投注區已選 `.bet-line` 注項空白問題。
- **行動觸控優化**：擴大賠率按鈕點擊熱區至 `>= 44px`、加入 `viewport-fit=cover` 支援 iPhone 安全區域、輸入框強制 `16px` 防止 iOS Safari 聚焦自動放大。
- **即時搜尋與「僅即場」篩選**：純前端 CSS 隱藏（`data-hkjc-filter-hidden`），不移除 React DOM 節點，保持 SPA 穩定性與即時賠率更新。
- **桌面預覽框**：於寬螢幕桌面瀏覽器開啟「永遠開啟」模式時，自動置中呈現 `480px` 手機預覽框。

---

## 安全與私隱承諾

- **最小權限**：僅請求 `storage` 與 `https://bet.hkjc.com/*`。
- **零外部依賴 / 零追蹤**：無第三方 npm 套件、無外部 API 請求、無動態程式碼執行。
- **嚴禁接觸憑證與自動下注**：絕不讀取 `#login-account-input` / `#login-password-input` 欄位值，亦絕不自動點擊登入（`div.signIn`）或確認投注（`button[data-testid="bet_placeBet_button"]`）。
- **非破壞性覆寫**：不刪除或搬移 HKJC React DOM 節點，切換回「原版網頁」即可 100% 還原。

---

## 目錄結構

```text
├── src/
│   ├── shared/
│   │   ├── routes.js        # 路由解析、主題色 tokens、啟用判斷
│   │   ├── storage.js       # Chrome/Safari 相容設定儲存
│   │   └── dom-bridge.js    # 安全 DOM 讀取與非破壞性篩選橋接層
│   ├── content/
│   │   ├── content.css      # App 模式響應式樣式與 Bottom Sheet
│   │   ├── shell-ui.js      # Shadow DOM <hkjc-app-shell> 導覽介面
│   │   └── main.js          # SPA 路由監聽、熱區代理與訊息通訊
│   └── popup/
│       ├── popup.html / popup.css / popup.js
├── scripts/
│   ├── generate-icons.py    # 產生 PNG 圖示（僅使用 Python 標準庫）
│   ├── build.mjs            # 零依賴建置並輸出 dist/chrome 與 dist/safari
│   └── build-safari-xcode.sh# 一鍵轉換為 iOS/macOS Safari Xcode 專案
├── tests/
│   └── extension.test.mjs   # Node 內建測試（路由、安全阻擋、建置與 manifest）
├── dist/chrome/             # Chrome / Edge 擴充套件（桌面載入未封裝項目）
├── dist/safari/             # Safari Web Extension 來源封裝（配合 Xcode）
├── dist/hkjc-chrome.zip     # Android Mises / Kiwi / Lemur 直接匯入壓縮包
├── dist/hkjc-app-mode.user.js # iPhone Safari（Userscripts/Stay）免 Xcode 單檔腳本
└── INSTALL_GUIDE_BEGINNER.md  # 新生小白安裝指引（繁體中文）
```

---

## 建置與測試

```bash
# 建置 dist/chrome/ 與 dist/safari/（自動產生 PNG 圖示並執行語法檢查）
npm run build

# 執行自動化單元與建置驗證測試
npm test
```

---

## 安裝指南

### 1. Chrome / Edge（桌面）與 Android（Kiwi / Mises / Edge）
1. 執行 `npm run build` 產生 `dist/chrome/`。
2. 開啟 `chrome://extensions/`，啟用右上角 **開發人員模式（Developer mode）**。
3. 點擊 **載入未封裝項目（Load unpacked）**，選擇 `dist/chrome/` 資料夾。
4. 前往 `https://bet.hkjc.com/ch/football/home`，即可透過工具列圖示切換「自動 / 永遠開啟 / 原版網頁」。

### 2. iOS / macOS Safari Web Extension
1. 本機需先從 Mac App Store 安裝完整 **Xcode**（並切換開發者工具路徑：`sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`）。
2. 執行一鍵轉換腳本：
   ```bash
   bash scripts/build-safari-xcode.sh
   ```
3. 使用 Xcode 開啟產生的 `safari-xcode/HKJC App Mode/HKJC App Mode.xcodeproj`。
4. 在 **Signing & Capabilities** 設定你的 Apple Developer Team，編譯並安裝至 macOS 或 iPhone / iPad。
5. 於 iOS **設定 → App → Safari → 延伸功能** 啟用「HKJC App 模式」，並允許存取 `bet.hkjc.com`。
