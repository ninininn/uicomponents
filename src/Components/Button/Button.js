import { Dom } from "../../Utils/Dom";
import { BaseComponent } from "../BaseCompo";

// custom btn components（WIP：type、events 尚未實作）
/**
 * @param {string} btnType - button type（目前僅儲存，未使用）
 * @param {object} options - { text, classes, disabled }；classes 會覆蓋預設的 ["btn"]
 */

export class Button extends BaseComponent {
  constructor(btnType, options) {
    const element = document.createElement("button");
    super(element);
    // this._elem = element;
    this.UItype = "Button";
    this.options = { ...this.defaultOptions, ...options };
    this.btnType = btnType;
    this.init(); // parent class's init()
  }

  // button 基本(預設)設定
  get defaultOptions() {
    return {
      type: "button",
      classes: ["btn"],
      text: "按鈕文字",
      events: [],
    };
  }

  init() {
    this.render();
    this.bindEvents();
  }
  // overwrite render()
  render() {
    if (this.options.disabled) this.el.disabled = true;
    Dom.addClass(this.el, this.options.classes);
    Dom.setText(this.el, this.options.text);
  }

  // overwrite bindEvents()
  bindEvents() { }
}
