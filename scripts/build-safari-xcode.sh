#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
SAFARI_DIST="$ROOT_DIR/dist/safari"
XCODE_OUT="$ROOT_DIR/safari-xcode"

if [[ ! -f "$SAFARI_DIST/manifest.json" ]]; then
  echo "找不到 dist/safari/manifest.json，正在執行建置..."
  node "$ROOT_DIR/scripts/build.mjs"
fi

if ! xcrun --find safari-web-extension-converter >/dev/null 2>&1; then
  echo "錯誤：此電腦未安裝完整 Xcode（找不到 xcrun safari-web-extension-converter）。"
  echo ""
  echo "安裝步驟："
  echo "  1. 前往 Mac App Store 安裝 Xcode。"
  echo "  2. 執行：sudo xcode-select -s /Applications/Xcode.app/Contents/Developer"
  echo "  3. 重新執行：bash scripts/build-safari-xcode.sh"
  echo ""
  echo "完成後會於 safari-xcode/ 產生支援 iOS + macOS 的 Safari Web Extension Xcode 專案。"
  exit 1
fi

echo "正在將 dist/safari 轉換為 iOS + macOS Safari Web Extension Xcode 專案..."
xcrun safari-web-extension-converter "$SAFARI_DIST" \
  --project-location "$XCODE_OUT" \
  --app-name "HKJC App Mode" \
  --bundle-identifier "com.local.hkjc-app-mode" \
  --swift \
  --force

echo "完成！請於 Xcode 開啟 $XCODE_OUT/HKJC App Mode/HKJC App Mode.xcodeproj，設定 Signing Team 後即可安裝至 iPhone / iPad / Mac Safari。"
