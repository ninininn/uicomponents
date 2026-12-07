import { createBreadcrumbs, createBreadcrumbsFromElement } from "./BreadcrumbsStory";
import "../Breadcrumbs.css";
import BreadcrumbsAPIdoc from "./BreadcrumbsAPIdoc.mdx";

export default {
    title: "Components/Breadcrumbs",
    tags: ["autodocs"],
    parameters: {
        docs: {
            source: {
                format: true,
                language: "html",
            },
            page: BreadcrumbsAPIdoc,
        },
    },
    render: ({ ...args }) => {
        return createBreadcrumbs({ ...args });
    },
    argTypes: {
        paths: {
            control: "object",
            description:
                "麵包屑路徑清單。有 `href` → 渲染成 `<a>`；有 `handler` → 渲染成 `<button>` 並綁定 click；兩者都沒有 → 純文字。**最後一項一律視為當前頁**（純文字 + `aria-current=\"page\"`），即使有 href/handler 也不會加上連結",
            table: {
                category: "configurations",
                type: { summary: "Array<{ label: string, href?: string, handler?: (e) => void }>" },
                defaultValue: { summary: "[]" },
            },
        },
        theme: {
            control: false,
            description: "主題色（**尚未實作**：目前設定不會影響樣式）",
            table: {
                category: "configurations",
                defaultValue: { summary: "var(--stx-system-primary)" },
                type: { summary: "string" },
            },
        },
        size: {
            control: false,
            description: "尺寸（**尚未實作**）",
            table: {
                category: "configurations",
                defaultValue: { summary: "md" },
                type: { summary: "string" },
            },
        },
        separator: {
            control: false,
            description: "分隔符號（**尚未實作**：目前固定由 CSS 顯示 `/`）",
            table: {
                category: "configurations",
                defaultValue: { summary: "/" },
                type: { summary: "string" },
            },
        },
    },
    args: {
        paths: [
            { label: "首頁", href: "/" },
            { label: "產品列表", href: "/products" },
            { label: "產品詳細", href: "/details" },
            { label: "產品詳細內容" },
        ],
    },
};

/** 手動傳入 paths 陣列 */
export const Manual = {
    args: {
        paths: [
            { label: "首頁", href: "/" },
            { label: "產品列表", href: "/products" },
            { label: "產品詳細", href: "/details" },
            { label: "產品詳細內容" },
        ],
    },
};

/** 使用 Breadcrumbs.throughPath() — 自動從巢狀 DOM 的 data-route 屬性產生路徑 */
export const ThroughPath = {
    render: () => createBreadcrumbsFromElement(),
    //此 story 不使用 args，隱藏 Controls 面板
    parameters: { controls: { disable: true } },
};
