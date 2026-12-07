import '../Button.css';
import { Button } from "../Button";

//對應 Button.css 實際存在的 class
const VARIANT_CLASS = { filled: null, outline: 'outline-btn', text: 'text-btn' };
const SIZE_CLASS = { xs: 'btn-xs', sm: 'btn-sm', md: null, lg: 'btn-lg', xl: 'btn-xl' };
const COLOR_CLASS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  danger: 'btn-danger',
  success: 'btn-success',
};

export const createButton = ({
  label = '按鈕文字',
  color = 'primary',
  variant = 'filled',
  size = 'md',
  disabled = false,
}) => {
  //classes 會覆蓋預設的 ["btn"]，所以要自行帶上 "btn"
  const classes = ['btn', COLOR_CLASS[color], VARIANT_CLASS[variant], SIZE_CLASS[size]]
    .filter(Boolean);

  const btn = new Button('button', { text: label, disabled, classes });
  return btn.el;
};
