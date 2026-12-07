import { createButton } from './ButtonStory';
import '../Button.css';

// ⚠️ WIP：Button 元件尚在開發中，type / events 等設定尚未實作
export default {
  title: 'Components/Button',
  tags: ['autodocs', 'wip'],
  parameters: {
    docs: {
      description: {
        component:
          '**🚧 開發中（WIP）**：目前只支援 `text`、`classes`、`disabled`；`type`、`events` 尚未實作，且尚未從套件 export。樣式可直接在 `<button>` 加上 `.btn` 系列 class 使用。',
      },
    },
  },
  render: ({ ...args }) => createButton({ ...args }),
  argTypes: {
    label: {
      control: 'text',
      description: '按鈕文字（對應 options.text）',
      table: { defaultValue: { summary: '按鈕文字' }, type: { summary: 'string' } },
    },
    color: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'danger', 'success'],
      description: '色系 class：`.btn-primary` / `.btn-secondary` / `.btn-danger` / `.btn-success`',
      table: { defaultValue: { summary: 'primary' }, type: { summary: 'string' } },
    },
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outline', 'text'],
      description: '樣式 class：filled（無額外 class）/ `.outline-btn` / `.text-btn`',
      table: { defaultValue: { summary: 'filled' }, type: { summary: 'string' } },
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: '尺寸 class：`.btn-xs` / `.btn-sm` / md（無額外 class）/ `.btn-lg` / `.btn-xl`',
      table: { defaultValue: { summary: 'md' }, type: { summary: 'string' } },
    },
    disabled: {
      control: 'boolean',
      description: '是否停用（對應 options.disabled）',
      table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
    },
  },
  args: {
    label: '按鈕文字',
    color: 'primary',
    variant: 'filled',
    size: 'md',
    disabled: false,
  },
};

export const Filled = {
  args: { label: 'Filled Button' },
};

export const Outline = {
  args: { label: 'Outline Button', variant: 'outline' },
};

export const Text = {
  args: { label: 'Text Button', variant: 'text' },
};
