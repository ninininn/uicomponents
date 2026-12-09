import { fn, expect, waitFor } from "storybook/test";

import { createSlider } from "./SliderStory.js";
import "../Slider.css";
import SliderAPIdoc from "./SliderAPIdoc.mdx";

//在 bar 上指定百分比位置觸發 pointerdown
const pointAt = (canvasElement, percent) => {
  const bar = canvasElement.querySelector(".slider-bar");
  const rect = canvasElement.querySelector(".slider").getBoundingClientRect();
  bar.dispatchEvent(
    new PointerEvent("pointerdown", {
      bubbles: true,
      clientX: rect.left + (rect.width * percent) / 100,
      clientY: rect.top,
    })
  );
};

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Components/Slider",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: SliderAPIdoc,
    },
  },
  render: (args) => createSlider(args),
  argTypes: {
    handlers: {
      control: false,
      description:
        "callback function，參數為目前 value（range 時為陣列）；點擊 bar 或拖曳 thumb 時觸發（目前每次會被呼叫兩次）",
      table: {
        category: "options parameter",
        defaultValue: { summary: "null" },
        type: { summary: "function" },
      },
    },
    initValue: {
      control: "object",
      description:
        "初始值（0–100）；range 時傳入陣列 `[start, end]`，只傳數字時為 `[initValue, max]`",
      table: {
        category: "options parameter",
        defaultValue: { summary: "0" },
        type: { summary: "number | array" },
      },
    },
    range: {
      control: "boolean",
      description: "控制雙向slider功能（range 時只能拖曳 thumb，點擊 bar 不會改變 value）",
      table: {
        category: "options parameter",
        defaultValue: { summary: "false" },
        type: { summary: "boolean" },
      },
    },
    min: {
      control: "number",
      description: "可拖曳的最小值。value 以 0–100（寬度百分比）計算，min 只限制下限",
      table: {
        category: "options parameter",
        defaultValue: { summary: "0" },
        type: { summary: "number" },
      },
    },
    max: {
      control: "number",
      description: "可拖曳的最大值（超過 100 沒有作用）",
      table: {
        category: "options parameter",
        defaultValue: { summary: "100" },
        type: { summary: "number" },
      },
    },
    step: {
      control: "number",
      description: "間隔（以百分比計算）",
      table: {
        category: "options parameter",
        defaultValue: { summary: "1" },
        type: { summary: "number" },
      },
    },
    thumbImg: {
      control: "text",
      description: "客製thumb圖示，可以放入圖片路徑來使用",
      table: {
        category: "options parameter",
        defaultValue: { summary: "null" },
        type: { summary: "string" },
      },
    },
    theme: {
      control: { type: "color", presetColors: ["var(--color-yellow-500)"] },
      description: "Slider主題色，可以傳入css variables 或是 HEX 色碼",
      table: {
        category: "options parameter",
        subcategory: "Inherits BaseComponent",
        defaultValue: { summary: "var(--color-primary-500)" },
        type: { summary: "string" },
      },
    },
    classes: {
      control: "object",
      description: "加在根節點上的 class",
      table: {
        category: "options parameter",
        defaultValue: { summary: '["slider"]' },
        type: { summary: "array" },
      },
    },
    disabled: {
      control: "boolean",
      description:
        "是否為disabled狀態（主題色改為灰色並移除操作），可以搭配Checkbox元件(傳入checked值)使用",
      table: {
        category: "options parameter",
        defaultValue: { summary: "false" },
        type: { summary: "boolean" },
      },
    },
    input: {
      control: false,
      description: "是否顯示輸入框（**尚未實作**）",
      table: {
        category: "options parameter",
        defaultValue: { summary: "false" },
        type: { summary: "boolean" },
      },
    },
  },
  args: { handlers: fn() },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const defaultSlider = {
  args: {
    initValue: 30,
    range: false,
    step: 1,
    disabled: false,
    theme: "#8bd7bb",
    min: 0,
    max: 100,
  },
  play: async ({ canvasElement, args }) => {
    const status = canvasElement.querySelector("p");
    await expect(status.textContent).toBe("value：30");

    pointAt(canvasElement, 50);
    await waitFor(() => expect(status.textContent).toBe("value：50"));
    await expect(args.handlers).toHaveBeenLastCalledWith(50);

    //還原
    pointAt(canvasElement, 30);
    await waitFor(() => expect(status.textContent).toBe("value：30"));
  },
};
export const customSlider = {
  args: {
    initValue: 30,
    range: false,
    step: 1,
    disabled: false,
    theme: "#8bd7bb",
    min: 0,
    max: 100,
    thumbImg: "/sticker.png",
  },
};
export const rangeSlider = {
  args: {
    initValue: [24, 64],
    range: true,
    step: 1,
    disabled: false,
    theme: "#8bd7bb",
    min: 0,
    max: 100,
  },
};
