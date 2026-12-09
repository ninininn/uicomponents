import { Select } from "../Select";

/**
 * 建立 Select 範例
 * - trigger 為陣列：target 當作 id，由元件自行產生 <input>、<ul>、<select>
 * - trigger 為字串：視為 CSS selector，從預先寫好的 HTML 結構中抓取節點後帶入
 */
export const createSelect = ({
  target,
  trigger,
  filter = false,
  filterHandler,
  changeHandler,
}) => {
  const bindFilteroption = filter ? { filter: true, filterHandler } : null;

  const status = document.createElement("p");
  status.className = "text-sm text-gray-500";

  //changeHandler 會被 bind 到 <select>，this 即為 <select>
  const onChange = function (event) {
    status.textContent = `change：value=${this.value}`;
    changeHandler?.call(this, event);
  };

  let selectInstance;
  if (Array.isArray(trigger)) {
    selectInstance = new Select(target, trigger, bindFilteroption, onChange);
  } else {
    const container = document.createElement("div");
    container.innerHTML = `
            <h3 class="input-label">title</h3>
            <label class="label input-label">
                <input type="text" class="select-input" />
            </label>
            <ul id="${target}" class="select-item"></ul>
            <select id="${target}_select" class="select dropdown-select">
                <option value="a">A</option>
                <option value="b">B</option>
                <option value="c">C</option>
            </select>
        `;
    const targetEl = container.querySelector(`#${target}`);
    const triggerEl = targetEl.previousElementSibling.querySelector(trigger);
    selectInstance = new Select(targetEl, triggerEl, bindFilteroption, onChange);
  }

  status.textContent = `value=${selectInstance.getBindSelect().value}`;
  selectInstance.containerEl.classList.add("flex", "gap-3", "items-center");

  const parent = document.createElement("div");
  parent.className = "grid gap-2";
  parent.append(selectInstance.containerEl, status);
  return parent;
};
