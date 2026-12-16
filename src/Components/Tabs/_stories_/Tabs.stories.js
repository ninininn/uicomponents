import { fn, expect } from "storybook/test";
// import { withActions } from 'storybook/actions/decorator';
import { action } from "storybook/actions";

import { createTabs } from "./TabsStory";
import "../Tabs.css";
import TabsAPIdoc from "./TabsAPIdoc.mdx";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Components/Tabs",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: TabsAPIdoc,
    },
  },
  // decorators: [withActions],
  render: ({ ...args }) => {
    // You can either use a function to create DOM elements or use a plain html string!
    let instance = createTabs({ ...args });
    return instance;
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["vertical", "horizontal"],
      description: "tabs元件排列方向",
      table: {
        category: "configurations",
        type: { summary: "string" },
        defaultValue: { summary: "vertical" },
      },
    },
    placement: {
      control: "select",
      options: ["top", "bottom", "start", "end"],
      description: "Tab list位置",
      table: {
        category: "configurations",
        defaultValue: { summary: "top" },
        type: { summary: "string" },
      },
    },
    theme: {
      control: "color",
      description: "主題色系（寫入根元素的 --theme）",
      table: {
        category: "configurations",
        defaultValue: { summary: "var(--color-primary-500)" },
        type: { summary: "string" },
      },
    },
    title: {
      control: "text",
      description: "tab 標題文字",
      table: {
        category: "tabs configurations",
        defaultValue: { summary: "-" },
        type: { summary: "string" },
      },
    },
    content: {
      control: "text",
      description: "panel內容",
      table: {
        category: "tabs configurations",
        defaultValue: { summary: "-" },
        type: { summary: "string | HTMLElement" },
      },
    },
    active: {
      control: "boolean",
      description: "預設顯示",
      table: {
        category: "tabs configurations",
        defaultValue: { summary: "false" },
        type: { summary: "boolean" },
      },
    },
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  // 預設args
  args: {
    // handlers: action("change"),
    orientation: "vertical",
    placement: "top",
    theme: "var(--color-primary-500)",
    title: "custom Tab 2",
    content: "custom content 2",
    active: false,
  },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Tabs = {
  args: {
    orientation: "vertical",
    placement: "top",
    theme: "var(--color-primary-500)",
    title: "custom Tab 2",
    content: "custom content 2",
    active: false,
  },
  play: async ({ canvas, userEvent }) => {
    // 點擊 Tab 3 後應切換為選取狀態，並只顯示對應的 panel
    const tab3 = canvas.getByRole("tab", { name: "Tab 3" });
    await userEvent.click(tab3);
    await expect(tab3).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("Content 3")).not.toHaveClass("hidden");
    await expect(canvas.getByText("Content 1")).toHaveClass("hidden");
  },
};
