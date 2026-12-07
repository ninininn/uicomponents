import "./Dropdown.css";
import { BaseComponent } from "../BaseCompo";
import { Dom, defineArgs } from "../../Utils/Dom";
import { defineTypeof, setUUID } from "../../Utils/Utils";

var dropdownDefaultConfig = {
  label: "選單", //自動建立trigger時的文字
  placement: "bottom", //top | bottom | left | right
  align: "start", //start | center | end
  offset: 8, //trigger與容器間距(px)
  duration: 150, //動畫時間(ms)
  content: null, //Node | string(一律當純文字)
  items: null, //[{ text, value, icon, disabled, handler(e, item) }]
  closeOnSelect: true,
  closeOnOutside: true,
  closeOnEsc: true,
  theme: "var(--color-primary-500)",
  onShow: null,
  onHide: null,
  onSelect: null,
};

const PLACEMENTS = ["top", "bottom", "left", "right"];
const ALIGNS = ["start", "center", "end"];
//icon允許的data URL圖片格式(不含svg，避免內嵌script)
const SAFE_DATA_IMAGE = /^data:image\/(png|jpe?g|gif|webp);/i;

export class Dropdown extends BaseComponent {
  /**
   * new Dropdown(triggerEl, options) | new Dropdown(options)
   */
  constructor(...args) {
    const { element: trigger, options } = defineArgs(args, "button");
    const config = Object.assign({}, dropdownDefaultConfig, options);

    const wrapper = Dom.create("div");
    Dom.addClass(wrapper, ["dropdown"]);

    //trigger已在DOM中時，wrapper放到原位置再把trigger移入
    if (trigger.parentNode) trigger.before(wrapper);
    wrapper.appendChild(trigger);

    super(wrapper, config.theme);
    this.UItype = "Dropdown";
    this._config = config;
    this._trigger = trigger;
    this._isOpen = false;
    this._id = `dropdown-${setUUID()}`;
    this._panel = Dom.create("div");

    this._init(args[0] instanceof HTMLElement);
    this.render();
    this._bindEvent();
  }

  get panel() {
    return this._panel;
  }

  get trigger() {
    return this._trigger;
  }

  get isOpen() {
    return this._isOpen;
  }

  //[內部控制]-初始化DOM結構
  _init(hasCustomTrigger) {
    const trigger = this._trigger;
    if (!hasCustomTrigger) {
      trigger.type = "button";
      Dom.addClass(trigger, ["btn"]);
      Dom.setText(trigger, String(this._config.label ?? ""));
    }
    Dom.addClass(trigger, ["dropdown-trigger"]);
    Dom.setAttr(trigger, "aria-haspopup", "true");
    Dom.setAttr(trigger, "aria-expanded", "false");
    Dom.setAttr(trigger, "aria-controls", this._id);

    Dom.addClass(this._panel, ["dropdown-panel"]);
    this._panel.id = this._id;
    Dom.setDataAttr(this._panel, "state", "closed");
    this.el.appendChild(this._panel);
  }

  _bindEvent() {
    this.onevent(this._trigger, "click", (e) => {
      e.preventDefault();
      this.toggle();
    });

    //選項點擊(事件委派)
    this.onevent(this._panel, "click", (e) => {
      const itemEl = e.target.closest(".dropdown-menu-item");
      if (!itemEl || !this._panel.contains(itemEl) || itemEl.disabled) return;
      const index = Number(itemEl.dataset.index);
      const item = this._items[index];
      if (!item) return;

      if (defineTypeof(item.handler, "func")) item.handler.call(this, e, item);
      this._callHook("onSelect", item, e);
      if (this._config.closeOnSelect) this.hide();
    });

    this.onClickOutside(this.el, () => {
      if (this._config.closeOnOutside) this.hide();
    });

    this.onevent(document, "keydown", (e) => {
      if (!this._isOpen) return;
      if (e.key === "Escape" && this._config.closeOnEsc) {
        this.hide();
        this._trigger.focus();
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        this._moveFocus(e.key === "ArrowDown" ? 1 : -1, e);
      }
    });
  }

  //[內部控制]-方向鍵在選項間移動焦點
  _moveFocus(step, e) {
    const items = Array.from(
      this._panel.querySelectorAll(".dropdown-menu-item:not(:disabled)")
    );
    if (items.length === 0) return;
    e.preventDefault();
    const current = items.indexOf(document.activeElement);
    const next =
      current === -1
        ? step > 0 ? 0 : items.length - 1
        : (current + step + items.length) % items.length;
    items[next].focus();
  }

  render() {
    const config = this._config;
    if (!PLACEMENTS.includes(config.placement)) {
      console.warn(`[Dropdown] 不支援的 placement：${config.placement}，改用 bottom`);
      config.placement = "bottom";
    }
    if (!ALIGNS.includes(config.align)) {
      console.warn(`[Dropdown] 不支援的 align：${config.align}，改用 start`);
      config.align = "start";
    }

    Dom.setProp(this.el, "--theme", this._theme || dropdownDefaultConfig.theme);
    Dom.setProp(this.el, "--dropdown-offset", `${Number(config.offset) || 0}px`);
    Dom.setProp(this.el, "--dropdown-duration", `${Number(config.duration) || 0}ms`);
    Dom.setDataAttr(this._panel, "placement", config.placement);
    Dom.setDataAttr(this._panel, "align", config.align);

    this._panel.replaceChildren();
    const contentEl = this._createContent(config.content);
    if (contentEl) this._panel.appendChild(contentEl);
    const menuEl = this._createMenu(config.items);
    if (menuEl) this._panel.appendChild(menuEl);

    Dom.setAttr(this._panel, "role", contentEl ? "dialog" : "menu");
  }

  //[內部控制]-建立自訂內容(string一律當純文字，避免XSS)
  _createContent(content) {
    if (content === null || content === undefined || content === "") return null;
    const container = Dom.create("div");
    Dom.addClass(container, ["dropdown-content"]);

    if (content instanceof Node) {
      container.appendChild(content);
    } else if (defineTypeof(content, "string") || defineTypeof(content, "num")) {
      Dom.setText(container, String(content));
    } else {
      console.warn("[Dropdown] content 只接受 Node 或 string，已忽略");
      return null;
    }
    return container;
  }

  //[內部控制]-建立選項清單
  _createMenu(items) {
    this._items = Array.isArray(items) ? items : [];
    if (this._items.length === 0) return null;

    const ul = Dom.create("ul");
    Dom.addClass(ul, ["dropdown-menu"]);
    Dom.setAttr(ul, "role", "none");

    this._items.forEach((item, index) => {
      if (!item || typeof item !== "object") return;
      const li = Dom.create("li");
      Dom.setAttr(li, "role", "none");
      const btn = Dom.create("button");
      btn.type = "button";
      Dom.addClass(btn, ["dropdown-menu-item"]);
      Dom.setAttr(btn, "role", "menuitem");
      Dom.setDataAttr(btn, "index", String(index));
      btn.disabled = Boolean(item.disabled);

      const icon = this._createIcon(item.icon);
      if (icon) btn.appendChild(icon);
      const text = Dom.create("span");
      Dom.setText(text, String(item.text ?? ""));
      btn.appendChild(text);

      li.appendChild(btn);
      ul.appendChild(li);
    });
    return ul;
  }

  //[內部控制]-建立icon(HTMLElement直接使用；string需通過URL安全檢查)
  _createIcon(icon) {
    if (!icon) return null;
    if (icon instanceof Element) {
      Dom.addClass(icon, ["dropdown-icon"]);
      return icon;
    }
    if (defineTypeof(icon, "string") && this._isSafeUrl(icon)) {
      const img = Dom.create("img");
      img.alt = "";
      img.src = icon;
      Dom.addClass(img, ["dropdown-icon"]);
      return img;
    }
    console.warn("[Dropdown] icon 不是允許的元素或安全的圖片網址，已略過");
    return null;
  }

  //[內部控制]-只允許 http/https(含相對路徑) 與點陣圖 data URL
  _isSafeUrl(src) {
    const value = src.trim();
    if (/^data:/i.test(value)) return SAFE_DATA_IMAGE.test(value);
    try {
      const url = new URL(value, window.location.href);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }

  _callHook(name, ...args) {
    const hook = this._config[name];
    if (defineTypeof(hook, "func")) hook.call(this, ...args);
  }

  //[外部控制]-開啟
  show() {
    if (this._isOpen) return;
    this._isOpen = true;
    Dom.setDataAttr(this._panel, "state", "open");
    Dom.setAttr(this._trigger, "aria-expanded", "true");
    this._callHook("onShow");
  }

  //[外部控制]-關閉
  hide() {
    if (!this._isOpen) return;
    this._isOpen = false;
    Dom.setDataAttr(this._panel, "state", "closed");
    Dom.setAttr(this._trigger, "aria-expanded", "false");
    this._callHook("onHide");
  }

  //[外部控制]-切換開關
  toggle() {
    this._isOpen ? this.hide() : this.show();
  }

  //[外部控制]-更新自訂內容
  setContent(content) {
    this._config.content = content;
    this.render();
  }

  //[外部控制]-更新選項清單
  setItems(items) {
    this._config.items = items;
    this.render();
  }

  //[外部控制]-更新顯示方向與對齊
  setPlacement(placement, align = this._config.align) {
    this._config.placement = placement;
    this._config.align = align;
    this.render();
  }

  //[外部控制]-移除監聽器與DOM
  destroy() {
    super.destroy();
    this.el.remove();
  }
}
