import { fn, expect } from "storybook/test";

import { createPagination } from "./PaginationStory";
import "../Pagination.css";
import PaginationAPIdoc from "./PaginationAPIdoc.mdx";

export default {
  title: "Components/Pagination",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: PaginationAPIdoc,
    },
  },
  render: ({ ...args }) => createPagination({ ...args }),
  argTypes: {
    total: {
      control: { type: "number", min: 0 },
      description: "資料總筆數（不是頁數）；總頁數 = `Math.ceil(total / pageSize)`",
      table: {
        category: "configurations",
        defaultValue: { summary: "0" },
        type: { summary: "number" },
      },
    },
    pageSize: {
      control: "select",
      options: [10, 20, 25, 50, 100, 1000],
      description: "每頁顯示筆數",
      table: {
        category: "configurations",
        defaultValue: { summary: "20" },
        type: { summary: "number" },
      },
    },
    currentPage: {
      control: { type: "number", min: 1 },
      description: "初始頁碼",
      table: {
        category: "configurations",
        defaultValue: { summary: "1" },
        type: { summary: "number" },
      },
    },
    jump: {
      control: "boolean",
      description: "是否顯示「前往第 N 頁」下拉選單（總頁數為 0 時不顯示）",
      table: {
        category: "configurations",
        defaultValue: { summary: "true" },
        type: { summary: "boolean" },
      },
    },
    controlPage: {
      control: "boolean",
      description: "是否顯示「每頁顯示 N 條」下拉選單（選項：10、20、25、50、100、1000）",
      table: {
        category: "configurations",
        defaultValue: { summary: "false" },
        type: { summary: "boolean" },
      },
    },
    theme: {
      control: "color",
      description: "主題色（頁碼 hover 與目前頁的顏色）",
      table: {
        category: "configurations",
        defaultValue: { summary: "var(--color-primary-500)" },
        type: { summary: "string" },
      },
    },
    handler: {
      control: false,
      description: "換頁或改變每頁筆數時呼叫 `({ page, size }) => void`",
      table: {
        category: "configurations",
        defaultValue: { summary: "undefined" },
        type: { summary: "function" },
      },
    },
  },
  args: {
    total: 500,
    pageSize: 20,
    currentPage: 1,
    jump: true,
    controlPage: false,
    theme: "var(--color-primary-500)",
    handler: fn(),
  },
};

export const Default = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "2" }));
    await expect(args.handler).toHaveBeenLastCalledWith({ page: 2, size: args.pageSize });
    //切回初始頁，讓畫面與 controls 的 currentPage 一致
    await userEvent.click(canvas.getByRole("button", { name: "1" }));
    await expect(args.handler).toHaveBeenLastCalledWith({ page: 1, size: args.pageSize });
  },
};

export const WithPageControl = {
  args: {
    controlPage: true,
  },
};

export const MiddlePage = {
  args: {
    total: 1000,
    pageSize: 10,
    currentPage: 50,
  },
};
