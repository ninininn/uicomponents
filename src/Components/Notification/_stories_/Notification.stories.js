import { fn } from "storybook/test";

import { createNotification } from './NotificationStory';
import "../Notification.css";
import "../../../Styles/style.css";
import NotificationAPIdoc from "./NotificationAPIdoc.mdx";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Components/Notification",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: NotificationAPIdoc,
    },
  },
  render: ({ ...args }) => createNotification({ ...args }),
  argTypes: {
    type: {
      control: "select",
      options: ["toast", "modal", "popover", "msg"],
      description: "要呼叫的靜態方法；此範例也會把同名的 `type` 放進 options（toast 需要 `type: \"toast\"` 才不會出現確認/取消按鈕）",
      table: {
        category: "method",
        defaultValue: { summary: "modal（options.type 未設定時）" },
        type: { summary: "string" },
      },
    },
    style: {
      control: "select",
      options: ["default", "bordered", "accent"],
      if: { arg: "type", eq: "toast" },
      description: "toast樣式",
      table: {
        category: "method's parameters",
        subcategory: "private property",
        defaultValue: { summary: "accent" },
        type: { summary: "string" },
      },
    },
    backdrop: {
      control: "select",
      options: ["static", "dynamic"],
      if: { arg: "type", eq: "modal" },
      description: "背景遮罩類型：static 點擊背景不會關閉、dynamic 點擊背景會關閉",
      table: {
        category: "method's parameters",
        subcategory: "private property",
        defaultValue: { summary: "static" },
        type: { summary: "string" },
      },
    },
    backdropClasses: {
      control: "text",
      if: { arg: "type", eq: "modal" },
      description: "背景遮罩的額外 class（會接在 `backdrop` class 之後）",
      table: {
        category: "method's parameters",
        subcategory: "private property",
        defaultValue: { summary: '""' },
        type: { summary: "string" },
      },
    },
    closable: {
      control: "boolean",
      if: { arg: "type", eq: "modal" },
      description: "是否可以按 `esc` 鍵關閉 modal",
      table: {
        category: "method's parameters",
        subcategory: "private property",
        defaultValue: { summary: "false" },
        type: { summary: "boolean" },
      },
    },
    triggerType: {
      control: "select",
      options: ["hover", "click", "none"],
      if: { arg: "type", eq: "popover" },
      description: "觸發動作類型",
      table: {
        category: "method's parameters",
        subcategory: "private property",
        defaultValue: { summary: "click" },
        type: { summary: "string" },
      },
    },
    offset: {
      control: "number",
      if: { arg: "type", eq: "popover" },
      description: "距離觸發元素的位置距離",
      table: {
        category: "method's parameters",
        subcategory: "private property",
        defaultValue: { summary: "10" },
        type: { summary: "number" },
      },
    },
    countdown: {
      control: "number",
      if: { arg: "type", eq: "msg" },
      description: "自訂倒數消失時間(ms)",
      table: {
        category: "method's parameters",
        subcategory: "private property",
        defaultValue: { summary: "1000" },
        type: { summary: "number" },
      },
    },
    theme: {
      control: "select",
      options: ["light", "dark"],
      description: "主題色系",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "light" },
        type: { summary: "string" },
      },
    },
    maxWidth: {
      control: "text",
      description: "通知視窗的最大寬度（CSS 值）",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "null" },
        type: { summary: "string" },
      },
    },

    area: {
      control: "object",
      description: "通知視窗的尺寸 `[寬, 高]`（CSS 值）",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "[auto, auto]" },
        type: { summary: "array" },
      },
    },
    icon: {
      control: "select",
      options: ["confirm", "error", "notice", "lock", "download"],
      description: "視窗icon圖示（讀取 `notify-icons/<icon>.svg`；toast 也會依此設定配色）",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "undefined（不顯示）" },
        type: { summary: "string" },
      },
    },
    msgContent: {
      control: "text",
      description: "訊息內容（以純文字顯示）",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "null" },
        type: { summary: "string" },
      },
    },
    customContent: {
      control: "text",
      description: "自訂內容：HTMLElement 或 HTML 字串（以 innerHTML 寫入，請勿放入未經處理的使用者輸入）",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "null" },
        type: { summary: "string | HTMLElement" },
      },
    },
    msgTitle: {
      control: "text",
      description: "通知視窗標題文字，如果不需要標題可以傳入空字串或是 \"false\"",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "通知" },
        type: { summary: "string" },
      },
    },
    classes: {
      control: "object",
      description: "自定義class陣列（modal、msg 設定 placement 時會保留）",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "[]" },
        type: { summary: "array" },
      },
    },
    placement: {
      control: { type: "select" },
      options: ["right-bottom", "right-top", "left-bottom", "left-top", "center-bottom", "center-top", "center"],
      description: "彈出位置（popover 不適用，位置由 flowbite 依 trigger 決定）",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "center" },
        type: { summary: "string" },
      },
    },
    confirm: {
      control: { type: "text" },
      description: "確認按鈕：文字字串，或 `[文字, callback]`（此處僅提供設定按鈕文字）；toast 不顯示",
      table: {
        category: "method's parameters",
        defaultValue: { summary: '["確認", null]' },
        type: { summary: "string | array" },
      },
    },
    cancel: {
      control: { type: "text" },
      description: "取消按鈕：文字字串，或 `[文字, callback]`（此處僅提供設定按鈕文字）；toast 不顯示",
      table: {
        category: "method's parameters",
        defaultValue: { summary: '["取消", null]' },
        type: { summary: "string | array" },
      },
    },
    btnList: {
      control: "object",
      description: "除了確認及取消以外的按鈕 `[{ text, classes, icon, handler(e, config) }]`",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "[]" },
        type: { summary: "array" },
      },
    },
    handler: {
      control: false,
      description: "綁定在 trigger 上的 click 事件；每次呼叫靜態方法都會再綁定一次（modal 未傳 trigger 時不綁定）",
      table: {
        category: "method's parameters",
        defaultValue: { summary: "null" },
        type: { summary: "function" },
      },
    },
  },
  args: {
    handler: fn(),
    type: "msg",
    theme: "light",
    maxWidth: "auto",
    area: ["auto", "auto"],
    icon: "notice",
    msgContent: "這是測試用通知內容",
    // customContent: `<div>customInner</div>`,
    msgTitle: "通知",
    classes: ["notification"],
    placement: "left-top",//因為不同類型能設定的位置不太一樣
    confirm: "確定",
    cancel: "取消",
    btnList: [],
    //toast private
    style: "accent",
    //modal private
    backdrop: "static",
    backdropClasses: "bg-gray-500/50",
    closable: false,
    //popover private
    triggerType: "click",
    offset: 10,
    //msg private
    countdown: 1000,
  },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Toast = {
  args: {
    type: "toast",
    placement: "right-top",
    msgContent: "動綠是昔毛叫這頭收乞高姐力司「黑枝乾」化氣星常每貝木嗎見雲黃巴事冬更珠，亭肖哪飯隻朱者英二活經貫綠「只地話入」卜風連語貓身陽黑空次司月她！還室意蝴士下卜後唱筆至旦民訴跑書向。後北愛升科訴把肖止聽對。",
    customContent: `<div>...customDiv</div>`,
    maxWidth: "360px",
  },
};
export const Modal = {
  args: {
    type: "modal",
    icon: "lock",
    msgTitle: "您的權限不足",
    msgContent: "請前往xx專區進行登錄",
    placement: "center",
    confirm: ["馬上前往", function () { alert("to other links..."); }],
    cancel: "取消",
    btnList: [
      {
        text: "前往",
        classes: ["btn-primary", "outline-btn"],
        handler: function (e, config) {
          alert("前往某網址");
        }
      },
      { icon: "sticker.png", text: "查看更多", classes: ["btn-secondary", "outline-btn"] },
    ]
  },
};
export const Popover = {
  args: {
    type: "popover",
  },
};
export const Msg = {
  args: {
    type: "msg",
    placement: "left-top",
  },
};
