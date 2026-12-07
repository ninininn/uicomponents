import { fn, expect } from "storybook/test";

import {
  createDropdown,
  createPlacements,
  createExampleContent,
  exampleItems,
} from "./DropdownStory";
import "../Dropdown.css";
import DropdownAPIdoc from "./DropdownAPIdoc.mdx";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Components/Dropdown",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: DropdownAPIdoc,
    },
  },
  render: ({ ...args }) => createDropdown({ ...args }),
  argTypes: {
    label: {
      control: "text",
      description: "未傳入 trigger 時，自動建立的按鈕文字（以純文字顯示）",
      table: { defaultValue: { summary: "選單" }, type: { summary: "string" } },
    },
    placement: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
      description: "容器顯示在 trigger 的哪一側",
      table: { defaultValue: { summary: "bottom" }, type: { summary: "string" } },
    },
    align: {
      control: "select",
      options: ["start", "center", "end"],
      description: "容器在另一軸上的對齊方式",
      table: { defaultValue: { summary: "start" }, type: { summary: "string" } },
    },
    offset: {
      control: { type: "number", min: 0 },
      description: "trigger 與容器的間距（px）",
      table: { defaultValue: { summary: 8 }, type: { summary: "number" } },
    },
    duration: {
      control: { type: "number", min: 0, step: 50 },
      description: "開關動畫時間（ms）",
      table: { defaultValue: { summary: 150 }, type: { summary: "number" } },
    },
    closeOnSelect: {
      control: "boolean",
      description: "點擊選項後是否自動關閉",
      table: { defaultValue: { summary: true }, type: { summary: "boolean" } },
    },
    content: {
      control: false,
      description: "自訂內容：`Node` 或 `string`（string 一律以純文字顯示）",
      table: { defaultValue: { summary: "null" }, type: { summary: "Node | string" } },
    },
    items: {
      control: "object",
      description: "選項清單 `[{ text, value, icon, disabled, handler }]`",
      table: { defaultValue: { summary: "null" }, type: { summary: "array" } },
    },
  },
  args: {
    label: "選單",
    placement: "bottom",
    align: "start",
    offset: 8,
    duration: 150,
    closeOnSelect: true,
    onSelect: fn(),
    onShow: fn(),
    onHide: fn(),
  },
};

export const Default = {
  args: {
    items: exampleItems,
  },
  play: async ({ canvasElement, args, userEvent }) => {
    const trigger = canvasElement.querySelector(".dropdown-trigger");
    const panel = canvasElement.querySelector(".dropdown-panel");

    await userEvent.click(trigger);
    await expect(panel.dataset.state).toBe("open");
    await expect(trigger.getAttribute("aria-expanded")).toBe("true");
    await expect(args.onShow).toHaveBeenCalled();

    //disabled 選項不觸發、不關閉
    const items = panel.querySelectorAll(".dropdown-menu-item");
    await expect(items[2].disabled).toBe(true);

    //點選項 → onSelect 並關閉
    await userEvent.click(items[0]);
    await expect(args.onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: "edit" }),
      expect.anything()
    );
    await expect(panel.dataset.state).toBe("closed");

    //Esc 關閉
    await userEvent.click(trigger);
    await userEvent.keyboard("{Escape}");
    await expect(panel.dataset.state).toBe("closed");
  },
};

export const Placements = {
  args: {
    items: exampleItems,
  },
  render: ({ ...args }) => createPlacements({ ...args }),
};

export const CustomContent = {
  args: {
    label: "更多資訊",
    items: [{ text: "查看詳情", value: "detail" }],
  },
  //DOM 節點不適合放在 args（會被 Storybook 序列化/重複使用），於 render 時建立
  render: ({ ...args }) =>
    createDropdown({ ...args, content: createExampleContent() }),
};

export const XssSafe = {
  args: {
    label: "<b>XSS</b>",
    content: '<img src=x onerror="alert(1)">',
    items: [
      { text: "<script>alert(1)</script>", value: "a" },
      { text: "危險 icon 已略過", value: "b", icon: "javascript:alert(1)" },
    ],
  },
  play: async ({ canvasElement }) => {
    const panel = canvasElement.querySelector(".dropdown-panel");
    //字串皆以純文字呈現，沒有被解析成元素
    await expect(canvasElement.querySelector(".dropdown-trigger b")).toBeNull();
    await expect(panel.querySelector("img, script")).toBeNull();
    await expect(panel.querySelector(".dropdown-content").textContent).toBe(
      '<img src=x onerror="alert(1)">'
    );
  },
};
