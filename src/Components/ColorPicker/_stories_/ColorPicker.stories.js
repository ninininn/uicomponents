import { fn } from "storybook/test";
import { createColorPicker, createPalette } from './ColorPickerStory';
import "../ColorPicker.css";
import ColorPickerAPIdoc from "./ColorPickerAPIdoc.mdx";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: "Components/ColorPicker",
  tags: ["autodocs"],
  parameters: {
    docs: {
      source: {
        format: true,
        language: "html",
      },
      page: ColorPickerAPIdoc,
    },
  },
  argTypes: {
    colorCounts: {
      control: { type: "number", min: 1 },
      type: { required: true },
      description: "要產出的顏色數量",
      table: {
        category: "palette config",
        defaultValue: { summary: "1" },
        type: { summary: "number" },
      },
    },
    limits: {
      control: { type: "number", min: 1 },
      type: { required: true },
      description: "選擇器最多儲存的顏色數量；達到上限時隱藏新增按鈕",
      table: {
        category: "configurations",
        defaultValue: { summary: "5" },
        type: { summary: "number" },
      },
    },
    colorMode: {
      control: "select",
      description: "回傳的色碼模式",
      options: ['hex', 'rgb', 'hsl'],
      table: {
        category: "palette config",
        defaultValue: { summary: "hex" },
        type: { summary: "string" },
      },
    },
    mode: {
      control: "select",
      description: "色碼模式，`current`、`getColor()` 與 handler 都會以此模式回傳",
      options: ['hex', 'rgb', 'hsl'],
      table: {
        category: "configurations",
        defaultValue: { summary: "hex" },
        type: { summary: "string" },
      },
    },
    defaults: {
      control: "object",
      description: "預設顏色陣列（可混用 hex/rgb/hsl，會轉換為 mode 格式；超過 limits 的部分會被捨棄）",
      table: {
        category: "configurations",
        defaultValue: { summary: "['#878787','#474747']" },
        type: { summary: "string[]" },
      },
    },
    style: {
      control: "select",
      options: ['random', 'same', 'contrast'],
      description: "色系樣式",
      table: {
        category: "palette config",
        defaultValue: { summary: "random" },
        type: { summary: "string" },
      },
    },
    tone: {
      control: "select",
      options: ['red', 'yellow', 'green', 'cyan', 'blue', 'purple'],
      description: "指定色系（style 為 same/contrast 時的基準色）；未設定時於模組載入時隨機選定一個",
      table: {
        category: "palette config",
        defaultValue: { summary: "隨機" },
        type: { summary: "string" },
      },
    },
    offset: {
      control: { type: "number", min: 1 },
      description: "偏移量（style 非 random 時，顏色之間的最小色相差）",
      table: {
        category: "palette config",
        defaultValue: { summary: "10" },
        type: { summary: "number" },
      },
    },
    alpha: {
      control: { type: "number", min: 0, max: 1 },
      description: "透明度",
      table: {
        category: "palette config",
        defaultValue: { summary: "1" },
        type: { summary: "number" },
      },
    },
    saturationFixed: {
      control: "boolean",
      description: "是否固定飽和度",
      table: {
        category: "palette config",
        defaultValue: { summary: "false" },
        type: { summary: "number | boolean" },
      },
    },
    saturation: {
      if: { arg: 'saturationFixed', truthy: true },
      control: { type: "number", min: 0, max: 100 },
      description: "飽和度固定值",
      table: {
        category: "palette config",
        defaultValue: { summary: "random(20~90)" },
        type: { summary: "number" },
      },
    },
    lightnessFixed: {
      control: "boolean",
      description: "是否固定明度",
      table: {
        category: "palette config",
        defaultValue: { summary: "false" },
        type: { summary: "number | boolean" },
      },
    },
    lightness: {
      if: { arg: 'lightnessFixed', truthy: true },
      control: { type: "number", min: 0, max: 100 },
      description: "明度固定值",
      table: {
        category: "palette config",
        defaultValue: { summary: "random(20~90)" },
        type: { summary: "number" },
      },
    },
    handler: {
      control: false,
      description: "顏色變動時呼叫 `(color: string) => void`，`this` 為 ColorPicker instance；觸發時機：拖曳面板、按下確認、點擊元件外部關閉面板",
      table: {
        category: "configurations",
        defaultValue: { summary: "undefined" },
        type: { summary: "function" },
      },
    },
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  // 預設args
  args: {
    // limits: 5,
    // colorCounts: 1,
    // colorMode: 'hsl',
    // mode:'hex',
    // defaults:["#878787","#474747"],
    // alpha: 1,
    // style: 'random',
    // offset: 10,
    // tone: 'red',
    // saturationFixed: false,
    // lightnessFixed: false,
  },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
// export const Defaults = {
//   args: {
//     limits: 5,
//     colorCounts: 1,
//     colorMode: 'hsl',
//     mode: 'hex',
//     defaults: ["#878787", "#474747"],
//     alpha: 1,
//     style: 'random',
//     offset: 10,
//     tone: 'red',
//     saturationFixed: false,
//     lightnessFixed: false,
//   },
//   // play: async ({ args, canvas, userEvent }) => {
//   //   await userEvent.type(canvas.getByText('一般勾選框'), '勾選框');
//   //   await userEvent.click(canvas.getByLabelText('一般勾選框'));
//   //   await expect(args.handlers).toHaveBeenCalled();
//   // }
// };
export const ColorPicker = {
  parameters: {
    controls: { include: ['limits', 'mode', 'defaults', 'handler'] },
  },
  render: (args) => createColorPicker(args),
  args: {
    limits: 5,
    mode: 'hex',
    defaults: ["#878787", "#474747"],
    handler: fn(),
  },
  // play: async ({ args, canvas, userEvent }) => {
  //   await userEvent.type(canvas.getByText('一般勾選框'), '勾選框');
  //   await userEvent.click(canvas.getByLabelText('一般勾選框'));
  //   await expect(args.handlers).toHaveBeenCalled();
  // }
};
// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Palette = {
  parameters: {
    controls: { include: ['colorCounts', 'colorMode', 'alpha', 'style', 'tone', 'offset', 'saturationFixed', 'saturation', 'lightnessFixed', 'lightness'] },
  },
  render: (args) => createPalette(args),
  args: {
    colorCounts: 10,
    colorMode: 'hsl',
    style: 'random',
    alpha: 1,
    offset: 20,
    saturationFixed: false,
    lightnessFixed: true,
    saturation: 90,
    lightness: 70,
  },
  // play: async ({ args, canvas, userEvent }) => {
  //   await userEvent.type(canvas.getByText('一般勾選框'), '勾選框');
  //   await userEvent.click(canvas.getByLabelText('一般勾選框'));
  //   await expect(args.handlers).toHaveBeenCalled();
  // }
};