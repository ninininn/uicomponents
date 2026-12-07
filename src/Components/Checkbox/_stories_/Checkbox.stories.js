import { fn, expect } from "storybook/test";

import { createCheckbox } from './CheckboxStory';
import "../Checkbox.css";
import CheckboxAPIdoc from "./CheckboxAPIdoc.mdx";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Components/Checkbox",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: CheckboxAPIdoc,
    },
  },
  render: ({ ...args }) => {
    let checkboxInstance = createCheckbox({ ...args });
    if (checkboxInstance.UItype ==="Checkbox"){
      return checkboxInstance.container;
    }else{
      return checkboxInstance.groupContainer;
    }
  },
  argTypes: {
    checked: {
      control: "boolean",
      // type: { required: true },
      description: "checked狀態",
      table: {
        category: "options parameter",
        defaultValue: { summary: "true" },
        type: { summary: "boolean" },
      },
    },
    value: {
      control: "text",
      // type: { required: true },
      description: "`<input/>`的 value 值，如果沒有特別設定則是直接套用`title`的值；switch 樣式可用 `|` 分隔 checked/unchecked 兩種值",
      table: {
        category: "options parameter",
        defaultValue: { summary: '""' },
        type: { summary: "string | number" },
      },
    },
    name: {
      control: "text",
      description: "`<input/>`的 name attribute；傳入的 `<input/>` 本身已有 name 時以它為主。CheckboxGroup 的 `getValue(name)` 以此查找",
      table: {
        category: "options parameter",
        defaultValue: { summary: "null" },
        type: { summary: "string" },
      },
    },
    theme: {
      control: "color",
      description: "色系控制，可以傳入HEX色碼；`disabled` 為 true 時固定為 `#808080`",
      table: {
        category: "options parameter",
        defaultValue: { summary: "var(--color-yellow-500)" },
        type: { summary: "string" },
      },
    },
    checkImg: {
      // control: { type: "file" },
      control: "select",
      options: ["眼睛組合", "愛心組合", "信封組合"],
      mapping: {
        "眼睛組合": ["/eye.svg", "/eye-off.svg"],
        "愛心組合": ["/heart.svg", "/heart-off.svg"],
        "信封組合": ["/envelope.svg", "/envelope-open.svg"],
      },
      if: { arg: "style", eq: "toggle" },
      description: "[僅限toggle樣式] 圖標路徑陣列 `[checked 圖, unchecked 圖]`；未設定時不顯示圖標",
      table: {
        category: "options parameter",
        defaultValue: { summary: "null" },
        type: { summary: "[string, string]" },
      },
    },
    classes: {
      control: "object",
      description: "`<input/>` 的 classes 陣列（會覆蓋預設值，需自行保留 `checkbox`）",
      table: {
        category: "options parameter",
        defaultValue: { summary: '["checkbox"]' },
        type: { summary: "array" },
      },
    },
    disabled: {
      control: { type: "boolean" },
      description: "是否可操作狀態(要注意和checked是不同意義)",
      table: {
        // type: { required: true },
        category: "options parameter",
        defaultValue: { summary: "false" },
        type: { summary: "boolean" },
      },
    },
    title: {
      control: { type: "text" },
      if: { arg: "style", neq: "toggle" },
      description: "`<label/>`文字內容，當style為toggle時則不會顯示；switch 樣式可用 `|` 分隔 checked/unchecked 兩種文字",
      table: {
        category: "options parameter",
        defaultValue: { summary: '""' },
        type: { summary: "string" },
      },
    },
    style: {
      control: "select",
      options: ["default", "switch", "toggle", "tag"],
      description: "樣式類型",
      table: {
        // type: { required: true },
        category: "options parameter",
        defaultValue: { summary: "default" },
        type: { summary: "string" },
      },
    },
    handlers: {
      control: false,
      description: "change 時呼叫，參數為目前的 checked 狀態 `(checked: boolean) => void`",
      table: {
        category: "options parameter",
        defaultValue: { summary: "null" },
        type: { summary: "function" },
      },
    },
    checkboxGroup: {
      control: "boolean",
      description: "[僅 Storybook 示意] 以 CheckboxGroup 包裝並加入兩個示意選項",
      table: {
        category: "storybook only",
        defaultValue: { summary: "false" },
        type: { summary: "boolean" },
      },
    },
  },
  args: {
    handlers: fn(),
    checkboxGroup: false,
  },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const defaultCheckbox = {
  args: {
    name: "testing",//name attribute
    style: "default", //樣式
    title: "一般勾選框", //文字
    value: "default", //<input/>的value attribute
    checked: true,
    theme: "#61d45b", //預設顏色
    checkImg: "眼睛組合", //check圖標(對應 mapping)
    classes: ["checkbox"],
    disabled: false,
  },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText("一般勾選框");
    await expect(input.name).toBe("testing");
    await expect(input.checked).toBe(args.checked);

    //切換一次確認 handlers，再切回來，讓畫面與 controls 的 checked 保持一致
    await userEvent.click(input);
    await expect(args.handlers).toHaveBeenLastCalledWith(!args.checked);
    await userEvent.click(input);
    await expect(args.handlers).toHaveBeenLastCalledWith(args.checked);
    await expect(input.checked).toBe(args.checked);
  },
};

export const toggleWithoutImg = {
  args: {
    style: "toggle",
    checked: true,
  },
};
