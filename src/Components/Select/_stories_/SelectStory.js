import { Select } from "../Select";

export const createSelect = ({ target, trigger, bindFilteroption = {}, filter, filterHandler, changeHandler = null }) => {
    bindFilteroption.filter = filter;
    bindFilteroption.filterHandler = filterHandler;

    if (Array.isArray(trigger)) {
        return new Select(target, trigger, bindFilteroption, changeHandler);
    } else {
        let container = document.createElement("div");
        container.innerHTML = `
            <h3 class="input-label">title</h3>
            <label class="label input-label">
                <input type="text" class="select-input" />
            </label>
            <ul id="${target}" class="select-item"></ul>
            <select id="${target.split('_')[0]}" class="select select-select">
                <option value="a">A</option>
                <option value="b">B</option>
                <option value="c">C</option>
            </select>
        `;
        let targetEl = container.querySelector(`#${target}`);
        let triggerEl = targetEl.previousElementSibling.querySelector(`${trigger}`);
        return new Select(targetEl, triggerEl, bindFilteroption, changeHandler);
    }
};
