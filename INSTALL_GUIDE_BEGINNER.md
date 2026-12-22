# 📱 HKJC App 模式・新生小白安裝指引

唔識寫程式、第一次裝瀏覽器外掛都完全冇問題！跟住下面步驟，大約 **2 分鐘** 就可以把 `bet.hkjc.com`（足球・賽馬・六合彩）變成順手好多嘅 **App 介面**。

> **先睇呢句最重要：**
> **官方手機版 Google Chrome（無論 iPhone 定 Android）都唔畀裝任何外掛**，所以請按你用緊咩手機，揀下面對應嘅免費方法 👇

---

## 30 秒揀啱你嘅安裝方法

| 你嘅裝置 | 建議瀏覽器 / App | 要用邊個檔案？ | 難易度 |
| :--- | :--- | :--- | :--- |
| **iPhone / iPad**（最推薦） | **Safari** ＋ 免費 **Userscripts** | `dist/hkjc-app-mode.user.js` | ⭐ 超簡單（免電腦・免 Xcode・唔會過期） |
| **Android 手機**（最推薦） | **Mises** / **Kiwi** / **Lemur Browser** | `dist/hkjc-chrome.zip` | ⭐ 超簡單（直接匯入 ZIP） |
| **Android 手機**（備選） | **Firefox** / **Edge** ＋ **Tampermonkey** | `dist/hkjc-app-mode.user.js` | ⭐⭐ 簡單 |
| **Mac / Windows 電腦** | **Chrome** / **Edge** | `dist/chrome/` 整個資料夾 | ⭐ 超簡單 |
| **iPhone 進階玩家** | 原生 Safari 延伸功能（需 Mac＋Xcode） | `dist/safari/` ＋ `build-safari-xcode.sh` | ⭐⭐⭐ 較進階（免費簽名每 7 日要重簽） |

---

## 方法一：iPhone / iPad（Safari・免電腦・最推薦）

### 第 1 步：下載免費工具
打開 **App Store**，搜尋並免費下載 **「Userscripts」**（藍底白色 `{}` 圖示，開源免費）。
> *（或者用 **Stay** App 都可以，操作差唔多。）*

### 第 2 步：把檔案放入 iPhone「檔案」資料夾
1. 用 **AirDrop**、**iCloud Drive**、**WhatsApp 傳畀自己**，把電腦入面嘅 `dist/hkjc-app-mode.user.js` 傳到 iPhone。
2. 儲存到「檔案（Files）」App 入面一個你記得嘅資料夾（例如 `iCloud 雲碟 → HKJC腳本`）。

### 第 3 步：叫 Userscripts 讀取呢個資料夾
1. 打開 iPhone 嘅 **Userscripts** App。
2. 點 **「Set Userscripts Directory」**，選擇你啱啱放 `hkjc-app-mode.user.js` 嘅資料夾（`HKJC腳本`）。

### 第 4 步：喺 iPhone 設定開啟 Safari 延伸功能
1. 打開 iPhone **「設定」** → **「App」**（舊版 iOS 直接睇下面）→ **「Safari」** → **「延伸功能」**。
2. 點入 **「Userscripts」** → 開啟 **「允許延伸功能」**。
3. 在下方網站權限，把 **`bet.hkjc.com`**（或全部網站）設為 **「允許」**。

### 第 5 步：打開馬會網頁即刻變身！
用 **Safari** 打開 `https://bet.hkjc.com/ch/football/home`：
- 頂部會出現彩色 App 欄（足球綠 / 賽馬藍 / 六合彩紅），底部會有 **4 格導覽列**：`足球` ｜ `賽馬` ｜ `六合彩` ｜ `投注・戶口`！
- 如果第一次未出現，點網址列左邊嘅 **「大小 / 拼圖圖示」** → 點 **Userscripts** → 確認 `HKJC 3-in-1 App 模式` 有打剔，然後重新整理網頁。

---

## 方法二：Android 手機（Mises / Kiwi / Lemur Browser）

### 第 1 步：安裝支援外掛嘅免費瀏覽器
去 **Google Play 商店** 下載以下其中一個免費瀏覽器（推薦 **Mises Browser** 或 **Kiwi Browser**，介面同 Chrome 幾乎一樣）：
- `Mises Browser`
- `Kiwi Browser`
- `Lemur Browser`

### 第 2 步：把壓縮檔傳到手機
把電腦入面嘅 **`dist/hkjc-chrome.zip`** 傳送到 Android 手機嘅 **「下載（Download）」** 資料夾。
> ⚠️ **唔使解壓縮！** 直接成個 `.zip` 檔留喺手機度就得。

### 第 3 步：匯入外掛
1. 打開 Mises / Kiwi 瀏覽器，點右上角 **`⋮` 選單** → **「擴充功能（Extensions）」**。
2. 開啟右上角 **「開發人員模式（Developer mode）」**。
3. 點 **「+ (from .zip/.crx/.user.js)」**（或「Load from .zip」）。
4. 選取手機下載資料夾入面嘅 **`hkjc-chrome.zip`**。

### 第 4 步：完成！
用該瀏覽器打開 `https://bet.hkjc.com/ch/football/home`，即刻自動切換成 App 操作介面！

---

## 方法三：Android Firefox / Edge（Tampermonkey）

1. 喺手機瀏覽器安裝免費延伸功能 **Tampermonkey**。
2. 把 `dist/hkjc-app-mode.user.js` 傳到手機。
3. 打開 Tampermonkey 設定 → **「工具（Utilities）」** → **「從檔案匯入（Import from file）」** → 選擇 `hkjc-app-mode.user.js` → 點「安裝」。
4. 打開 `bet.hkjc.com` 即自動生效！

---

## 方法四：Mac / Windows 電腦（Chrome / Edge）

1. 打開 Chrome，於網址列輸入 `chrome://extensions/`（Edge 請輸入 `edge://extensions/`）。
2. 開啟右上角 **「開發人員模式」**。
3. 點左上角 **「載入未封裝項目（Load unpacked）」**。
4. 選擇成個 **`dist/chrome/`** 資料夾（注意：唔係 `.zip`，係解開嘅資料夾）。
5. 打開 `https://bet.hkjc.com/ch/football/home`，可以點瀏覽器右上角外掛圖示，揀 **「永遠開啟」** 喺電腦預覽 480px 手機版介面！

---

## 方法五（進階）：iPhone 原生 Safari 延伸功能（需 Mac ＋ Xcode）

如果你部 Mac 有裝免費 **Xcode**，想做到完全獨立嘅 iOS App 延伸功能：
1. 喺專案資料夾執行：`bash scripts/build-safari-xcode.sh`。
2. 用 Xcode 打開產生嘅 `safari-xcode/HKJC App Mode/HKJC App Mode.xcodeproj`。
3. 接上 iPhone，喺 **Signing & Capabilities** 揀你嘅 Apple ID，按 ▶️ Run 安裝到手機。
4. 喺 iPhone **設定 → App → Safari → 延伸功能** 啟用「HKJC App 模式」。
> *提醒：免費 Apple ID 安裝嘅 App 每 7 天需要接返電腦重新按一次 Run 簽名；一般日常使用強烈推薦用 **方法一（Userscripts）**，永久唔會過期！*

---

## 日常點樣操作？（v2 全新對齊官方 App 介面）

- **翠綠頂欄＋4 格底線分頁**：足球主頁已對齊官方 3-in-1 App，一屏睇到 **4–5 場緊湊賽事**，可直接點 **所有賽事 ｜ 即場賽事 ｜ 過關 ｜ 派彩快**。
- **底部 6 格導覽列**：一按切換 **足球 ｜ 過關 ｜ 賽馬 ｜ 六合彩 ｜ 投注區 ｜ 意見**（右上角有紅點顯示已選注數；「**意見**」附 Telegram 圖示，一按直開 [t.me/r4e954](https://t.me/r4e954) 回報意見）。
- **「過關」多場頁（v3.2 升級）**：進入 **過關** 選好 A/B/C 多場後，第二步預設已自動幫你 **「全選」** 全部投注種類；跨場切換勾選時，底部會記住並即時更新 **`加入注項 (1) → (2) → (3)`**，最後**只需按一次「加入注項」**即可一次生成過關單！
- **白色操作條**：底部「**加入注項**」有勾選賠率時會自動變成金黃色；一旦勾選咗 **2 場或以上足球**，左邊仲會彈出綠色 **「過關易 (N)」** 按鈕！
- **「過關易」玩法（v3 真正零重複選取・貼齊官方 App 流程 A / B）**：
  1. **流程 A（主頁選多場）**：勾選 2 場或以上 → 點右下黃色 **「加入注項」** → **自動跳入投注區**看到全部已選項目。
  2. **流程 B（單場賠率頁）**：進入任一賽事選好項目 → 點右下黃色 **「加入注項」** → **自動跳入投注區**。
  3. 喺投注區點上方綠色 **「過關易 開始」** → 揀過關方式（例如 `2X1`、`3X1`、`3X4`、`3X7`）同用 **黃色快捷鍵盤**（`$10 / $20 / $50 / $100`）輸入注額。
  4. 撳底部綠色 **「加入過關至投注區」**，系統會直接幫你喺**同一個投注區**生成真實嘅馬會過關單（**完全唔使跳頁重選！**），最後由你親自檢查並按黃色「發送注項」。
  *(快捷鍵：喺主頁選好 2 場後直接點底部綠色 **「過關易 (N)」**，亦會自動幫你先加入投注區再彈出過關易！)*
- **右上角放大鏡 🔍**：即時搜尋隊伍、聯賽、編號、馬名或騎師；足球仲可以一按「**僅即場**」。
- **1 秒切回原版網頁**：點頂欄右上角 **「原版」** 按鈕就即刻還原馬會原樣；想再開啟，點右下角藍色 **「App 模式」** 按鈕就返嚟！

---

## 常見問題（FAQ）

### Q1：呢個外掛安唔安全？會唔會偷我戶口密碼或者亂幫我落注？
**絕對唔會。**
- 佢只係幫你**換件靚啲、易撳啲嘅介面衫**（調整排版、字體同按鈕大細）。
- 程式碼**零外部傳送、零追蹤**，完全唔會讀你個戶口號碼或密碼欄位，亦**唔會**自動幫你撳「登入」或「發送注項」。所有登入與確認下注全部都喺馬會官方原生頁面由你自己撳。

### Q2：裝完之後打開 `bet.hkjc.com` 冇變樣點算？
請逐項檢查以下 3 點：
1. 你係唔係開咗 **官方手機版 Chrome**？記住要用 **iPhone Safari（方法一）** 或 **Android Mises/Kiwi（方法二）**。
2. iPhone 用戶：去 **設定 → App → Safari → 延伸功能 → Userscripts**，確認「允許延伸功能」係**綠色開啟**，而且 `bet.hkjc.com` 設為「允許」。
3. 睇下網頁右下角有冇一粒藍色 **「App 模式」** 浮動按鈕 — 如果有，代表先前撳咗「原版」，撳返佢一下就即刻恢復！

### Q3：點解某啲細微位置（例如登入後即場核取方塊）想再確認一次？
因為馬會會根據登入狀態與即場開盤情況控制核取方塊，裝好喺手機登入後，先試揀一注確認能順利「加入投注區」，再用最放心。隨時想核對亦可以右上角一按「原版」對比。

### Q4：點樣完全移除？
- **iPhone Safari (Userscripts)**：去「檔案」刪走 `hkjc-app-mode.user.js`，或者直接喺設定關閉 Userscripts。
- **Android / 電腦**：喺瀏覽器嘅「擴充功能」頁面點 **「移除」**，即刻乾乾淨淨唔留痕跡！
