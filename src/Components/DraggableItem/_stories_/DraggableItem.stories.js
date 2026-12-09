import { fn } from "storybook/test";

import { createDraggableItem, exampleData } from './DraggableItemStory';
import "../DraggableItem.css";
import DraggableItemAPIdoc from "./DraggableItemAPIdoc.mdx";

export default {
  title: "Components/DraggableItem",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: DraggableItemAPIdoc,
    },
  },
  render: ({ ...args }) => createDraggableItem({ ...args }),
  argTypes: {
    group: {
      control: "text",
      description: "群組名稱；同名群組之間可以互相拖曳。也可以傳入物件 `{ name, pull, put }`（見 group 子項目）",
      table: {
        category: "configurations",
        defaultValue: { summary: "draggable-group" },
        type: { summary: "string | object" },
      },
    },
    name: {
      control: "text",
      description: "group 物件的 name（群組名稱）",
      table: {
        category: "configurations",
        subcategory: 'group',
        defaultValue: { summary: "-" },
        type: { summary: "string" },
      },
    },
    pull: {
      control: "select",
      options: ['true', 'false', 'clone'],
      mapping: { 'true': true, 'false': false, clone: 'clone' },
      description: "能否把項目拖到其他群組：true 移動、false 禁止、'clone' 複製；也可傳入群組名稱陣列或函式",
      table: {
        category: "configurations",
        subcategory: 'group',
        defaultValue: { summary: "true" },
        type: { summary: "string | boolean | array | function" },
      },
    },
    put: {
      control: "select",
      options: ['true', 'false'],
      mapping: { 'true': true, 'false': false },
      description: "能否接收其他群組拖進來的項目；也可傳入允許的群組名稱陣列或函式",
      table: {
        category: "configurations",
        subcategory: 'group',
        defaultValue: { summary: "true" },
        type: { summary: "boolean | array | function" },
      },
    },
    sort: {
      control: "boolean",
      description: "是否可以排序",
      table: {
        category: "configurations",
        defaultValue: { summary: "true" },
        type: { summary: "boolean" },
      },
    },
    delay: {
      control: { type: "number", min: 0 },
      description: "按下後要經過多久(ms)才開始拖曳",
      table: {
        category: "configurations",
        defaultValue: { summary: "0" },
        type: { summary: "number" },
      },
    },
    animation: {
      control: { type: "number", min: 0 },
      description: "排序動畫時間 ms（0 為沒有動畫）",
      table: {
        category: "configurations",
        defaultValue: { summary: "0" },
        type: { summary: "number" },
      },
    },
    easing: {
      control: "select",
      options: ["ease-in-out", "linear", "cubic-bezier(1, 0, 0, 1)"],
      description: "動畫漸變函數（未設定時使用瀏覽器預設）",
      table: {
        category: "configurations",
        defaultValue: { summary: "null" },
        type: { summary: "string" },
      },
    },
    filter: {
      control: "text",
      description: "不可拖曳的元素 selector",
      table: {
        category: "configurations",
        defaultValue: { summary: ".ignore-dragging" },
        type: { summary: "string" },
      },
    },
    dataIdAttr: {
      control: "text",
      description: "作為排序 key 的 attribute 名稱；`getSortingIndex()` 會回傳各項目此 attribute 的值（沒有此 attribute 的項目會自動產生 key）",
      table: {
        category: "configurations",
        defaultValue: { summary: "data-drag" },
        type: { summary: "string" },
      },
    },
    ghostClass: {
      control: "text",
      description: "拖曳時放置位置提示(placeholder)的 css class",
      table: {
        category: "configurations",
        defaultValue: { summary: "drag-indicator" },
        type: { summary: "string" },
      },
    },
    chosenClass: {
      control: "text",
      description: "自訂chosen item元素的css class",
      table: {
        category: "configurations",
        defaultValue: { summary: "sortable-chosen" },
        type: { summary: "string" },
      },
    },
    dragClass: {
      control: "text",
      description: "自訂dragging item元素的css class",
      table: {
        category: "configurations",
        defaultValue: { summary: "sortable-drag" },
        type: { summary: "string" },
      },
    },
    direction: {
      control: "select",
      options: ['horizontal', 'vertical'],
      description: "插入軸方向",
      table: {
        category: "configurations",
        defaultValue: { summary: "horizontal" },
        type: { summary: "string" },
      },
    },
    data: {
      control: "object",
      description: "初始化時建立資料 Map：依排序順序，第 n 個排序 key 對應到此物件**第 n 個屬性的 key 名稱**（不是值），可用 `getDataMap(key)` 取得",
      table: {
        category: "configurations",
        defaultValue: { summary: "{}" },
        type: { summary: "object" },
      },
    },
    onEnd: {
      control: false,
      description: "拖曳結束時呼叫 `(evt) => void`，`this` 為 DraggableItem instance。其他 Sortable 事件（onStart、onMove、onAdd、onUpdate、onRemove、onSort、onChoose、onUnchoose、onFilter、onClone、onChange）用法相同",
      table: {
        category: "events",
        defaultValue: { summary: "undefined" },
        type: { summary: "function" },
      },
    },
  },
  args: {
    group: "draggable-group",
    name: 'draggable-group',
    pull: 'true',
    put: 'true',
    dataIdAttr: "data-drag",
    data: exampleData,
    sort: true,
    delay: 0,
    animation: 150,
    direction: 'horizontal',
    easing: "cubic-bezier(1, 0, 0, 1)",
    filter: '.ignore-dragging',
    ghostClass: 'drag-indicator',
    chosenClass: 'sortable-chosen',
    dragClass: 'sortable-drag',
    onEnd: fn(),
  },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const DraggableItem = {
  args: {
    group: 'draggable-group',
    name: 'draggable-group',
    pull: 'true',
    put: 'true',
    delay: 0,
    animation: 200,
    chosenClass: 'chosen-item',
    dragClass: 'sortable-drag',
  },
};