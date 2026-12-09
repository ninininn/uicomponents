import { fn, expect, userEvent, within, waitFor } from "storybook/test";

import { createSelect } from "./SelectStory";
import "../Select.css";
import SelectAPIdoc from "./SelectAPIdoc.mdx";

const example_selectOptions = [
  { value: "1", text: "近1年交易" },
  { value: "2", text: "近2年交易" },
  { value: "3", text: "近3年交易" },
  { value: "4", text: "近4年交易" },
  { value: "5", text: "近5年交易" },
  { value: "0", text: "交易時間不拘", selected: true },
];

//基本過濾函式：this 為 trigger <input>
function filterItem() {
  let inputValue = this.value;
  let ownli = this.parentNode.parentNode.querySelectorAll(".select-item li");
  ownli.forEach((li) => {
    li.textContent.includes(inputValue)
      ? li.classList.remove("hidden")
      : li.classList.add("hidden");
  });
}

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Components/Select",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: SelectAPIdoc,
    },
  },
  render: (args) => createSelect(args),
  argTypes: {
    target: {
      control: "text",
      type: { required: true },
      description:
        "目標節點 `<ul>`。可帶入節點，或帶入字串（trigger 為陣列時，作為產生的 `<select>` id）",
      table: {
        type: { summary: "HTMLElement | string" },
      },
    },
    trigger: {
      control: "object",
      type: { required: true },
      description:
        "觸發元素 `<input>`；或帶入選項陣列 `[{ value, text, selected? }]`，由元件自動產生 `<input>`、`<select>`",
      table: {
        type: { summary: "HTMLElement | Array" },
      },
    },
    bindFilteroption: {
      control: false,
      description:
        "第三個參數，開啟過濾功能的設定物件 `{ filter, filterHandler }`；此範例由下方 `filter`、`filterHandler` 組成",
      table: {
        defaultValue: { summary: "null" },
        type: { summary: "object" },
      },
    },
    filter: {
      control: "boolean",
      description: "是否開啟過濾功能（trigger 為 `<input>` 時才有效）",
      table: {
        category: "bindFilteroption",
        defaultValue: { summary: "false" },
        type: { summary: "boolean" },
      },
    },
    filterHandler: {
      control: false,
      description: "過濾函式，綁定在 trigger `<input>` 的 input 事件，`this` 為 `<input>`",
      table: {
        category: "bindFilteroption",
        defaultValue: { summary: "null" },
        type: { summary: "function" },
      },
    },
    changeHandler: {
      control: false,
      description: "綁定在 `<select>` 的 change 事件，`this` 為 `<select>`",
      table: {
        defaultValue: { summary: "null" },
        type: { summary: "function" },
      },
    },
  },
  args: {
    target: "example_select",
    trigger: example_selectOptions,
    filter: false,
    filterHandler: filterItem,
    changeHandler: fn(),
  },
};

export const defaultSelect = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvasElement.querySelector(".select-input");
    const select = canvasElement.querySelector("select");

    await expect(input.value).toBe("交易時間不拘");
    await expect(select.value).toBe("0");

    await userEvent.click(input);
    await userEvent.click(canvas.getByText("近2年交易", { selector: "li" }));
    await expect(input.value).toBe("近2年交易");
    await expect(select.value).toBe("2");
    await expect(args.changeHandler).toHaveBeenCalled();

    //還原
    await userEvent.click(input);
    await userEvent.click(canvas.getByText("交易時間不拘", { selector: "li" }));
    await waitFor(() => expect(select.value).toBe("0"));
  },
};

export const WithFilter = {
  args: {
    target: "filter_select",
    filter: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvasElement.querySelector(".select-input");
    const visibleItems = () =>
      [...canvasElement.querySelectorAll(".select-item li")].filter(
        (li) => !li.classList.contains("hidden")
      );

    await userEvent.click(input);
    await userEvent.clear(input);
    await userEvent.type(input, "3");
    await expect(visibleItems().map((li) => li.textContent)).toEqual(["近3年交易"]);

    //還原：清空過濾文字並選回預設項目
    await userEvent.clear(input);
    await expect(visibleItems()).toHaveLength(6);
    await userEvent.click(canvas.getByText("交易時間不拘", { selector: "li" }));
    await waitFor(() => expect(input.value).toBe("交易時間不拘"));
  },
};

export const FromExistingDom = {
  args: {
    target: "dom_select",
    trigger: ".select-input",
  },
  parameters: {
    controls: { exclude: ["target", "trigger"] },
  },
};
