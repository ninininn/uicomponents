import { Dropdown } from "../Dropdown";

export const exampleItems = [
    { text: "編輯", value: "edit" },
    { text: "複製", value: "copy" },
    { text: "封存（停用）", value: "archive", disabled: true },
    { text: "刪除", value: "delete" },
];

//以 DOM API 組出自訂內容(安全寫法，不使用 innerHTML)
export function createExampleContent() {
    const wrap = document.createElement("div");
    wrap.classList.add("grid", "gap-1", "max-w-60");
    const title = document.createElement("strong");
    title.textContent = "自訂內容";
    const desc = document.createElement("p");
    desc.textContent = "content 可傳入任意 Node，string 則一律以純文字顯示。";
    wrap.append(title, desc);
    return wrap;
}

export const createDropdown = ({ ...args }) => {
    const container = document.createElement("div");
    container.classList.add("flex", "items-center", "justify-center", "p-24");
    const instance = new Dropdown(args);
    container.appendChild(instance.el);
    return container;
};

//四個方向並列
export const createPlacements = ({ ...args }) => {
    const container = document.createElement("div");
    container.classList.add("flex", "flex-wrap", "items-center", "justify-center", "gap-16", "p-24");
    ["top", "bottom", "left", "right"].forEach((placement) => {
        const instance = new Dropdown({ ...args, placement, label: placement });
        container.appendChild(instance.el);
    });
    return container;
};
