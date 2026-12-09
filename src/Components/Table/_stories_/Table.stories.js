import { Dom } from "../../../Utils/Dom";
import { createTable } from "./TableStory";
import "../Table.css";
import TableAPIdoc from "./TableAPIdoc.mdx";
import { Notification } from "../../Notification/Notification";

const toolArg = (description) => ({
  control: "boolean",
  if: { arg: "tools", truthy: true },
  description,
  table: {
    category: "configurations",
    subcategory: "tools feature",
    defaultValue: { summary: "true" },
    type: { summary: "boolean" },
  },
});

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Components/Table",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: TableAPIdoc,
    },
  },
  render: (args) => createTable(args),
  argTypes: {
    id: {
      control: "text",
      description: "`<table>` 元素的 id",
      table: {
        category: "configurations",
        defaultValue: { summary: '""' },
        type: { summary: "string" },
      },
    },
    name: {
      control: "text",
      description: "Table name（目前僅保存在 config，未使用）",
      table: {
        category: "configurations",
        defaultValue: { summary: "defaultTable" },
        type: { summary: "string" },
      },
    },
    limits: {
      control: "select",
      options: [10, 20, 25, 50, 100, 1000],
      description: "每頁顯示的最多筆數",
      table: {
        category: "configurations",
        defaultValue: { summary: "25" },
        type: { summary: "number" },
      },
    },
    container: {
      control: false,
      description:
        "要放入的容器（selector 或 HTMLElement）；工具列、表格、分頁都會放進這個容器。此範例固定傳入按鈕下方的節點",
      table: {
        category: "configurations",
        defaultValue: { summary: "null" },
        type: { summary: "string | HTMLElement" },
      },
    },
    cols: {
      control: "object",
      description: "欄位設定陣列，各欄位屬性請參考下方說明",
      table: {
        category: "configurations",
        defaultValue: { summary: "[]" },
        type: { summary: "array" },
      },
    },
    selection: {
      control: false,
      description: "勾選功能，目前僅支援 `\"checkbox\"`（其他值會造成錯誤）",
      table: {
        category: "configurations",
        defaultValue: { summary: "checkbox" },
        type: { summary: "string" },
      },
    },
    tools: {
      control: "boolean",
      description:
        "是否顯示工具列。元件實際接收的是陣列（例 `[\"group\", \"exports\", \"print\", \"search\"]`）或 `false`，此範例由下方開關組成",
      table: {
        category: "configurations",
        defaultValue: { summary: '["group","exports","print","search"]' },
        type: { summary: "array | false" },
      },
    },
    groupTool: toolArg("欄位顯示切換工具（`\"group\"`）"),
    exportsTool: toolArg("匯出工具（`\"exports\"`）"),
    printTool: toolArg("列印工具（`\"print\"`）"),
    searchTool: toolArg("關鍵字過濾工具（`\"search\"`）"),
    theme: {
      control: "color",
      description: "表格色系",
      table: {
        category: "configurations",
        defaultValue: { summary: "var(--color-primary-500)" },
        type: { summary: "string" },
      },
    },
    controlPage: {
      control: "boolean",
      description: "是否可以操作每頁顯示數量",
      table: {
        category: "configurations",
        defaultValue: { summary: "undefined" },
        type: { summary: "boolean" },
      },
    },
    classes: {
      control: "object",
      description: "加在表格外層容器的 class",
      table: {
        category: "configurations",
        defaultValue: { summary: '["table-container"]' },
        type: { summary: "array" },
      },
    },
    emptyText: {
      control: "text",
      description: "沒有資料時顯示的文字",
      table: {
        category: "configurations",
        defaultValue: { summary: "No data available" },
        type: { summary: "string" },
      },
    },
  },
  // 預設args
  args: {
    id: "table_first",
    classes: ["table-container"],
    limits: 25,
    selection: "checkbox",
    tools: true,
    theme: "var(--color-primary-500)",
    controlPage: true,
    groupTool: true,
    exportsTool: true,
    printTool: true,
    searchTool: true,
  },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Table = {
  args: {
    id: "test-table",
    name: "測試表格",
    cols: [
      {
        field: "sex",
        title: "性別",
        sort: true,
        fixed: false,
        align: "center",
        template: function (data) {
          let template = `<div>${data}</div>`;
          this._elem.innerHTML = template;
        },
      },
      {
        field: "marry_count",
        title: "結婚次數",
        sort: true,
        fixed: false,
        align: "center",
      },
      {
        field: "nation",
        title: "國籍",
        sort: "descending",
        fixed: false,
        align: "center",
        visible: false,
        resize: true,
      },
      {
        field: "edu",
        title: "學歷",
        sort: "descending",
        fixed: false,
        align: "center",
        resize: true,
      },
      {
        field: "operate",
        title: "操作",
        sort: false,
        fixed: false,
        template: function (data) {
          let isSelectable = Boolean(data);
          let buttons = [
            {
              classes: [
                "btn-sm",
                `${isSelectable ? "btn-success" : "btn-secondary"}`,
              ],
              text: "查看細節",
              handler: function (e) {
                e.stopPropagation(); //避免觸發選取該row
                Notification.modal({
                  customContent: `<div>${JSON.stringify(data)}</div>`,
                });
              },
            },
            {
              classes: ["btn-sm", "btn-danger"],
              text: "刪除此列",
              handler: function (e) {
                e.stopPropagation(); //避免觸發選取該row
                console.log("btn handler get value:", data);
              },
            },
          ];
          let btnContainer = document.createElement("div");
          Dom.addClass(btnContainer, ["flex", "gap-2", "justify-center"]);
          Dom.setBtnGroup(buttons, btnContainer);
          this._elem.appendChild(btnContainer);
        },
        print: false,
      },
    ],
    limits: 25,
  },
};
