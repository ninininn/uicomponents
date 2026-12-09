import "../Slider.css";
import { Slider } from "../Slider";

//移除未設定的 args，避免以 undefined 覆蓋元件預設值
const omitUndefined = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

export const createSlider = ({ handlers, ...options }) => {
  const parent = document.createElement("div");
  parent.className = "w-70 grid gap-2";

  const status = document.createElement("p");
  status.className = "text-sm text-gray-500";
  const showValue = (value) => {
    status.textContent = `value：${JSON.stringify(value)}`;
  };

  const slider = new Slider(
    omitUndefined({
      ...options,
      handlers: (value) => {
        showValue(value);
        handlers?.(value);
      },
    })
  );
  showValue(slider.getValue());

  parent.append(slider.el, status);
  return parent;
};
