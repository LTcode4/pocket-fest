# 節慶輕遊 Pocket Fest

節慶小遊戲合輯：滑動卡片挑一款，打開瀏覽器就能玩。點點風格、無圖片，所有圖案都是 SVG 點陣即時產生。

正式連結：https://pocket-fest.web-interactive.org（英文版 `/en/`）

## 收錄遊戲

| 節慶 | 遊戲 | 連結 |
|---|---|---|
| 聖誕節 | 雪橇快遞 Sleigh Rush | https://sleigh-rush.web-interactive.org |
| 萬聖節 | 步步驚魂 Step by Scream | https://step-by-scream.web-interactive.org |

新增遊戲：在 `src/data/games.ts` 的 `GAMES` 加一筆（中英文標題、說明、網址、主色、主題 `theme`、點陣圖案 `DotPart[]`）。滑到哪張卡片，背景（`FestBackdrop.vue`）、標題動畫（`components/titles/`）與卡片外溢裝飾（`CardDeco.vue`）就切換成該節慶主題；新節慶需在這三處加上對應主題。英文版連結會自動加上 `en/`。

## 技術

| 項目 | 使用 |
|---|---|
| 框架 | Vue 3 + Quasar 2（`@quasar/app-vite`）+ TypeScript |
| 樣式 | Tailwind CSS + SCSS |
| 卡片選單 | 原生 `scroll-snap` 橫向捲動；桌機支援滑鼠拖曳、滾輪、方向鍵、左右箭頭 |
