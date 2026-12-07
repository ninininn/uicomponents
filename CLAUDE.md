# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code)
when working with code in this repository.

始終用繁體中文說明

## Project Overview

UICompos（npm 套件名 `@nstx/uicompos`）是團隊專案用的 UI 元件庫，使用 Vanilla JavaScript，不依賴 React 等框架。
樣式採 Tailwind CSS 4 + Flowbite plugin，design token 由 Tokens Studio 匯出、經 Style Dictionary 轉成 CSS variables。

## Build & Run

- `npm run dev` - Vite 開發伺服器（port 3000）
- `npm run build` - 以 library mode 打包到 `dist/`（`npm publish` 前會透過 `prepublishOnly` 自動執行）
- `npm run storybook` - Storybook 開發（port 6006）
- `npm run build-storybook` / `npm run deploy-storybook` - 建置靜態 Storybook 並用 `gh-pages` 部署到 GitHub Pages（`.storybook/main.js` 設定 `base: "/uicomponents/"`）
- `npm run build-tokens` - 執行 `sd.config.js`，由 `tokens.json` 重新產生 `src/Styles/primitive.css`、`semantic.css`、`component.css`
- 測試：Vitest + `@storybook/addon-vitest`（Playwright chromium headless）會把每個 story 當成測試執行，設定在 `vite.config.js` 的 `test.projects`。執行方式：`npx vitest`（單一檔案：`npx vitest src/Components/Tabs`）。專案沒有獨立的 unit test 檔案。
- 沒有設定 lint 和 formatter。

## Technology Stack

- Vanilla JavaScript（ES modules，`"type": "module"`）
- Tailwind CSS 4.3.5（`@tailwindcss/vite`）+ Flowbite 4
- Storybook 10.6.7（`@storybook/html-vite`）
- Vite 8.3.8（使用 `rolldownOptions`）
- Runtime 相依套件：`flowbite`、`sortablejs`、`exceljs`、`@preact/signals-core`
- Design tokens：`style-dictionary` + `@tokens-studio/sd-transforms`

## Directory Structure

```text
uicomponents/
├─ src/
│  ├─ index.js                 # 套件進入點：具名 export 各元件 + default export UIcompos 物件，並 import style.css
│  ├─ Components/
│  │  ├─ BaseCompo.js          # 大部分元件繼承的 BaseComponent
│  │  └─ <Name>/
│  │     ├─ <Name>.js          # 元件類別，檔案開頭 import "./<Name>.css"
│  │     ├─ <Name>.css         # 元件樣式（@reference style.css + @layer components）
│  │     └─ _stories_/         # 注意是單底線 _stories_
│  │        ├─ <Name>.stories.js   # CSF story：title "Components/<Name>"、argTypes、render
│  │        ├─ <Name>Story.js      # create<Name>(args) 工廠函式，story 的 render 會呼叫它
│  │        └─ <Name>APIdoc.mdx    # 自訂 docs 頁，透過 parameters.docs.page 掛上
│  ├─ core/webComponent.js     # 實驗性 custom element（custom-table），尚未被 export
│  ├─ Docs/                    # 全域 Storybook MDX 文件（Symbols、Utility Functions）
│  ├─ Styles/
│  │  ├─ primitive.css         # 自動產生：--stx-ref-*（reference token）
│  │  ├─ semantic.css          # 自動產生：--stx-system-*（system token）
│  │  ├─ component.css         # 自動產生：--stx-<component>-*（component token）
│  │  └─ style.css             # import token、tailwindcss、flowbite，並用 @theme 把 token 對應成 Tailwind 主題
│  └─ Utils/
│     ├─ Dom.js                # Dom 物件（create/addClass/setAttr/setBtn/setPosition…）、findElem、defineArgs
│     ├─ Events.js             # EventManager：以 AbortController 統一管理和清除 listener
│     ├─ Reactive.js           # 自製 signal 系統：createSignal / createEffect / computed / batch，以及舊版 Proxy 的 Reactive()
│     ├─ Utils.js              # tools：defineTypeof、dataSorter、clamp、debounce、setUUID、positionFloat、onClickOutside…
│     ├─ Color.js              # Palette、Color、ColorFormat
│     ├─ Exporter.js / Printer.js  # 表格匯出（exceljs）與列印
├─ .storybook/                 # main.js、preview.js（import style.css、prettier 格式化 source、dark theme）、DocumentationTemplate.mdx
├─ public/                     # SVG icon；也是 Storybook 的 staticDirs，元件可直接 import（例：ColorPicker import add.svg）
├─ tokens.json                 # Tokens Studio 匯出的原始 token（ref / system / component 三個 set）
├─ sd.config.js                # Style Dictionary 設定（處理跨 set reference、kebab-case 命名、prefix "stx"）
├─ Skills/                     # 自訂 Claude skill（draw-flow、explain-code）
├─ CHANGELOG.md                # 版本變更紀錄（繁中，Keep a Changelog 格式）
└─ dist/                       # build 輸出（gitignored）：uicompos.js（ES only）、uicompos.css
```

## Architecture

### 元件模式

- 大部分元件都是 `class X extends BaseComponent`，請參考 [BaseCompo.js](src/Components/BaseCompo.js)：
  - `constructor(elem, theme)`：子類別通常會先建立根元素再呼叫 `super(rootEl, config.theme)`
  - `el` getter 會回傳根 DOM 元素；`render()` 由子類別實作；`setTheme()` 會重新 render
  - 事件請用 `this.onevent(target, event, handler)` 綁定（回傳 cleanup 函式），`destroy()` 會一次移除全部 listener；另外也提供 `onClickOutside`、`appendMotion`
- 設定會用模組層級的 `var <name>DefaultConfig = {...}`，再透過 `Object.assign({}, defaultConfig, config)` 合併。
- 主題色會用 CSS custom property 傳入（例：`Dom.setProp(this.el, '--theme', theme)`），預設值通常是 `var(--color-...)`。
- 例外：`Dropdown`、`DatePicker` 直接繼承 **Flowbite** 元件（不是 BaseComponent）；`Notification` 內部會使用 Flowbite 的 `Modal`/`Popover`/`Dismiss`。
- 元件之間可以互相組合：`Table` 使用 `Checkbox`、`Pagination`、`Printer`、`Exporter`；`Pagination` 使用 `Dropdown`、`Checkbox`、`Notification`；`Card` 使用 `Notification`。
- 程式碼註解和 console 訊息大多使用繁體中文，修改時請沿用。

### 新增 / 修改元件時

1. 在 `src/Components/<Name>/` 建立 `<Name>.js` 和 `<Name>.css`，並在 JS 裡 `import "./<Name>.css"`。
2. CSS 開頭寫 `@import "tailwindcss"; @reference "../../Styles/style.css";`，樣式放在 `@layer components` 中並用 `@apply`。
3. 在 `_stories_/` 新增 `.stories.js`、`Story.js` 工廠函式和 `APIdoc.mdx`（Storybook 只會掃描 `_stories_` 資料夾）。
4. **要對外發布的元件，必須在 [src/index.js](src/index.js) 加入具名 export 和 `UIcompos` 物件。** 目前 Breadcrumbs、Button、Navbar、Pagination、DatePicker 尚未 export。
5. 更新 `CHANGELOG.md` 與 `package.json` 的版本號。

### Design tokens

- 不要手動修改 `primitive.css`、`semantic.css`、`component.css`。請修改 `tokens.json` 後再執行 `npm run build-tokens`。
- 變數命名：`--stx-ref-*`、`--stx-system-*`、component token 會移除 set 前綴（例：`--stx-btn-md`）。
- `style.css` 的 `@theme` 區塊把 token 對應成 Tailwind 的 `--radius-*`、`--color-*` 等值，讓 utility class 可以直接使用 token。

## 注意事項

- `.storybook/main.js` 的 stories glob 寫的是 `../src/docs/**/*.mdx`（小寫），但實際資料夾是 `src/Docs`。Windows 不分大小寫所以能正常運作，在大小寫敏感的環境（例如 Linux CI）則可能找不到這些文件。
- `Notification_bak.js`、`Notification_bak2.js` 是舊版備份，不會被引用。
- `preview.js` 的 decorator 會 monkey-patch `document.body.appendChild`，讓浮層（Flowbite、Notification）能掛進 preview iframe。在 Storybook 中除錯浮層位置時請留意這一點。
