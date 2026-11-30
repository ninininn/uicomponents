# Changelog

本專案的所有重要變更都會記錄在此檔案。

## [Unreleased]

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
