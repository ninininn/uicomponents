# Changelog

本專案的所有重要變更都會記錄在此檔案。
## [2.0.1] - 2026-12-16

### 修正

- Tabs：未傳入 `theme` 時沒有套用預設主題色；預設值改為 `var(--color-primary-500)`（原本的 `--color-theme-primary` 變數不存在）。
- Tabs：`content` 傳入陣列時不再被攤平成多個 panel 而造成 tab 與 panel 錯位；`content` 可傳入任何 DOM Node。
- Tabs：`setActiveTab()` 會檢查序號範圍，超出範圍時不切換並顯示警告；`activeTabIndex` 一律為 number。
- Tabs：實作 `render()`，`setTheme()` 現在可以更改主題色；點擊事件改用 `onevent()` 綁定，`destroy()` 可正確移除。
- Tabs：tab 按鈕加上 `type="button"`，放在 `<form>` 內不會觸發送出；移除建構函式中的 `console.log`。

## [2.0.0] - 2026-12-07

### ⚠️ Breaking changes

- 原先 Dropdown 元件正式改為 Select 元件，下拉選單請改用 `Select`（API 與舊 Dropdown 相同）。
- `Dropdown` 重新設計為點擊觸發的浮動小容器，改為繼承 `BaseComponent`（不再繼承 Flowbite），舊 API（`renderDropdownChildren`、`updateValue` 等）全部移除。
- `Dropdown.css` 中舊的 `.dropdown-item`、`.dropdown-input` 樣式已移除，請改用 `Select` 對應的 `.select-item`、`.select-input`。

### 新增

- Dropdown：`new Dropdown(trigger?, options)`
  - `placement`（top / bottom / left / right）與 `align`（start / center / end）
  - 開關時有淡入 + 朝方向位移的漸變動畫，可用 `duration` 調整，支援 `prefers-reduced-motion`
  - `content`（Node 或純文字）與 `items` 選項清單可同時使用
  - 點擊外部、Esc 關閉；方向鍵切換選項；`aria-expanded` 等無障礙屬性
  - 方法：`show()`、`hide()`、`toggle()`、`setContent()`、`setItems()`、`setPlacement()`、`destroy()`
- 安全性：Dropdown 不使用 `innerHTML`，string 內容一律以純文字顯示，icon 網址僅允許 http(s)、相對路徑與點陣圖 data URL。

## [1.2.0] - 2026-12-07
- 用以表示下拉清單的 Dropdown 元件改用 Select 元件替代，後續版本將完全改用 Select 元件作為下拉清單。

## [1.1.0] - 2026-12-04
- 修正 Dropdown 元件在托拉選單內 scrollbar 時會觸發 pointerdown 帶入值的問題。

## [1.0.7] - 2026-11-30

### 修正

- Dropdown：清單內沒有任何選項時，初始化或呼叫 `updateValue()` 不再報錯，輸入框會顯示為空值（不選擇任何選項）。

## [1.0.6] - 2026-11-30

### 變更

- 相依套件升級：`flowbite` 3.1.2 → 4.0.2、`@preact/signals-core` 1.12.1 → 1.14.5、`sortablejs` 1.15.6 → 1.15.7。

### 修正

- Tailwind 響應式斷點（`xs:`、`sm:`、`md:`、`lg:`、`xl:`、`2xl:`、`3xl:`）先前未生效，現已正常運作。

### ⚠️ 注意

- 因上述斷點修正，以下元件在寬螢幕下的排版可能與先前不同，更新後請確認畫面：
  - BasicInfoCard：`md:col-span-2`、`md:col-span-3`
  - Checkbox 群組：`sm:flex`
  - Dropdown：`md:max-h-70`

## [1.0.5] - 2026-05-27

### 新增

- BasicInfoCard：支援關閉（closable）與最小化（minimize）設定。

## [1.0.2] - 2026-03-30

首次發佈（1.0.0 ～ 1.0.2）。

### 新增

- 元件：Checkbox、Dropdown、ColorPicker、Notification、Slider、BasicInfoCard、Tabs、Table、DraggableItem。
- 工具：Palette、Dom、tools、BaseComponent。
- 響應式狀態：`createSignal`、`createEffect`、`computed`。
- 樣式：`@nstx/uicompos/style`（含 Design Tokens）。
