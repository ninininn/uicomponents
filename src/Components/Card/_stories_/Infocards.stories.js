import { fn, expect } from "storybook/test";

import { createCards } from "./CardsStory";
import "../Cards.css";
import CardsAPIdoc from "./CardsAPIdoc.mdx";

//其他元件相關css
import "../../Notification/Notification.css";
import "../../Select/Select.css";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Components/Infocards",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: CardsAPIdoc,
    },
  },
  render: ({ ...args }) => createCards({ ...args }),
  argTypes: {
    cardSize: {
      control: "select",
      options: [1, 2, 3],
      // type: { required: true },
      description: "卡片尺寸大小",
      table: {
        category: "parameters",
        subcategory: "Inherits Card 類別",
        defaultValue: { summary: "1" },
        type: { summary: "number" },
      },
    },
    minimize: {
      control: "boolean",
      description: "縮小功能",
      table: {
        category: "parameters",
        subcategory: "Inherits Card 類別",
        defaultValue: { summary: "true" },
        type: { summary: "boolean" },
      },
    },
    closable: {
      control: "boolean",
      // type: { required: true },
      description: "關閉功能",
      table: {
        category: "parameters",
        subcategory: "Inherits Card 類別",
        defaultValue: { summary: "true" },
        type: { summary: "boolean" },
      },
    },
    infoList: {
      control: false,
      description: "資料欄位設定陣列，每個 `{}` 為一個 row 區塊；各欄位說明見下方 infoList properties（此範例以下方各欄位 controls 組成第一個區塊）",
      table: {
        category: "parameters",
        type: { summary: "array" },
      },
    },
    title: {
      control: "text",
      description: "卡片標題文字",
      table: {
        category: "parameters",
        subcategory: "Inherits Card 類別",
        type: { summary: "string" },
      },
    },
    blockId: {
      control: "text",
      description: "區塊指定id",
      table: {
        category: "infoList poperties",
        type: { summary: "string" },
      },
    },
    blockclass: {
      control: "object",
      description: "區塊classes",
      table: {
        category: "infoList poperties",
        type: { summary: "array" },
      },
    },
    label: {
      control: "text",
      description: "資料標題；傳入陣列可在同一 row 顯示多組（需搭配 value 陣列）",
      table: {
        category: "infoList poperties",
        type: { summary: "string | array" },
      },
    },
    value: {
      control: "text",
      description: "資料內容（與 label 對應）",
      table: {
        category: "infoList poperties",
        type: { summary: "string | number | array" },
      },
    },
    customInner: {
      control: "text",
      description: "自訂內容：HTML 字串（以 innerHTML 寫入，請勿放入未經處理的使用者輸入）、HTMLElement，或兩者組成的陣列",
      table: {
        category: "infoList poperties",
        type: { summary: "string | HTMLElement | array" },
      },
    },
    btn: {
      control: false,
      description: "按鈕設定陣列 `[{ text, class, handler, id }]`（此範例以下方 btn 分類的 controls 組成一個按鈕）",
      table: {
        readonly: true,
        category: "infoList poperties",
        type: { summary: "array" },
      },
    },
    text: {
      control: { type: "text" },
      if: { arg: "btn", exists: true },
      description: "按鈕文字",
      table: {
        category: "infoList poperties",
        subcategory: "btn",
        type: { summary: "string" },
      },
    },
    class: {
      control: "object",
      if: { arg: "btn", exists: true },
      description: "按鈕 classes 陣列（預設已帶入 `.btn`）",
      table: {
        category: "infoList poperties",
        subcategory: "btn",
        type: { summary: "array" },
      },
    },
    handler: {
      control: false,
      if: { arg: "btn", exists: true },
      description: "按鈕 click 事件函式，`this` 會綁定為 BasicInfoCard instance",
      table: {
        // type: { required: true },
        category: "infoList poperties",
        subcategory: "btn",
        defaultValue: { summary: "null" },
        type: { summary: "function" },
      },
    },
    id: {
      control: false,
      if: { arg: "btn", exists: true },
      description: "按鈕 id",
      table: {
        category: "infoList poperties",
        subcategory: "btn",
        type: { summary: "string" },
      },
    },
    btngroupClass: {
      control: "text",
      description: "按鈕群組樣式，以空白分隔的字串（沒有設定時，若該區塊沒有 label 則沿用 blockclass）",
      table: {
        // type: { required: true },
        category: "infoList poperties",
        subcategory: "btn",
        defaultValue: { summary: "null" },
        type: { summary: "string" },
      },
    },
  },
  args: {
    title: "測試面板",
    cardSize: 1,
    closable: true,
    minimize: true,
    blockclass: [],
    label: "資料欄位A",
    value: "資料A",
    handler: fn(),
  },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const defaultInfocard = {
  args: {
    blockId: "testing",
    blockclass: ["gap-3"],
    label: "資料欄位A: ",
    value: "資料內容A",
    customInner: `<div class="border-2 border-gray-400 rounded-sm p-2">自訂義區塊</div>`,
    title: "測試面板", //文字
    cardSize: 1,
    closable: true,
    minimize: true,
    btn: [],
    text: "開始查詢",
    class: ["btn-secondary"],
    btngroupClass: "flex flex-nowrap ml-2",
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "開始查詢" }));
    await expect(args.handler).toHaveBeenCalled();
  },
};
