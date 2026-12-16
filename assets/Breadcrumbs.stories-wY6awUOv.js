import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,o as n,r,s as i,u as a}from"./blocks-gwT75y1v.js";import{s as o}from"./chunk-W22LQPXL-BFH_Bymq.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,o as u,r as d,t as f}from"./BaseCompo-Dty9CpKh.js";var p,m;function h(){return(h=e((()=>{l(),u(),p={paths:[],theme:`var(--stx-system-primary)`,size:`md`,separator:`/`},m=class e extends f{constructor(e){let t=d.create(`div`);super(t),this.UItype=`Breadcrumbs`,this._config=Object.assign({},p,e),this._init()}static throughPath(t,{attr:n=`data-route`,onNavigate:r}={}){let i=[],a=t;for(;a;)a.hasAttribute(n)&&i.unshift({el:a,label:a.getAttribute(n)}),a=a.parentElement;let o=i.map(({el:e,label:t},n)=>n===i.length-1||!r?{label:t}:{label:t,handler:()=>r(e)});return new e({paths:o})}_init(){d.setAttr(this.el,`aria-label`,`breadcrumb`),d.addClass(this.el,`breadcrumb`);let e=d.create(`ol`);d.addClass(e,`breadcrumb-list`),this._config.paths.forEach((t,n)=>{let r=n===this._config.paths.length-1,i=d.create(`li`);if(d.addClass(i,[`breadcrumb-item`]),r)d.setAttr(i,`aria-current`,`page`),d.addClass(i,[`breadcrumb-item--current`]),d.setText(i,t.label);else if(t.href){let e=d.create(`a`);e.href=t.href,d.setText(e,t.label),i.append(e)}else if(t.handler){let e=d.create(`button`);e.type=`button`,d.addClass(e,[`breadcrumb-btn`]),d.setText(e,t.label),this.onevent(e,`click`,t.handler),i.append(e)}else d.setText(i,t.label);e.append(i)}),this.el.append(e)}}})))()}var g,_;function v(){return(v=e((()=>{h(),g=({paths:e})=>{let t=document.createElement(`div`);t.className=`p-4`;let n=new m({paths:e});return t.appendChild(n.el),t},_=()=>{let e=document.createElement(`div`);e.className=`p-4 flex flex-col gap-6`;let t=document.createElement(`section`);t.setAttribute(`data-route`,`首頁`);let n=document.createElement(`section`);n.setAttribute(`data-route`,`產品列表`);let r=document.createElement(`section`);r.setAttribute(`data-route`,`產品詳細`);let i=document.createElement(`section`);i.setAttribute(`data-route`,`產品詳細頁面`),r.appendChild(i),n.appendChild(r),t.appendChild(n);let a=document.createElement(`p`);a.className=`text-sm mt-2 text-gray-500`,a.textContent=`當前：產品詳細頁面`;let o=m.throughPath(i,{onNavigate:e=>{a.textContent=`切換到：${e.getAttribute(`data-route`)}`}});return e.appendChild(o.el),e.appendChild(a),e}})))()}function y(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(n,{isTemplate:!0,title:`How to use Breadcrumbs`}),`
`,(0,x.jsx)(a,{}),`
`,(0,x.jsxs)(t.p,{children:[`適用 : 顯示目前頁面在階層中的位置，並可點擊回到上層頁面；繼承自 `,(0,x.jsx)(t.code,{children:`BaseComponent`}),`。`]}),`
`,(0,x.jsx)(i,{}),`
`,(0,x.jsx)(t.h1,{id:`controls`,children:`Controls`}),`
`,(0,x.jsx)(r,{}),`
`,(0,x.jsx)(t.hr,{}),`
`,(0,x.jsx)(t.h1,{id:`usage-api`,children:`Usage API`}),`
`,(0,x.jsxs)(t.p,{children:[`初始化有兩種方式：手動傳入 `,(0,x.jsx)(t.code,{children:`paths`}),` 陣列，或用靜態方法 `,(0,x.jsx)(t.code,{children:`throughPath()`}),` 從巢狀 DOM 自動產生。`]}),`
`,(0,x.jsx)(t.pre,{children:(0,x.jsx)(t.code,{className:`language-javascript`,children:`// 1) 手動傳入 paths
const crumbs = new Breadcrumbs({ paths });
container.appendChild(crumbs.el);

// 2) 從 DOM 自動產生
const crumbs = Breadcrumbs.throughPath(currentEl, { attr, onNavigate });
`})}),`
`,(0,x.jsxs)(t.blockquote,{children:[`
`,(0,x.jsx)(t.h3,{id:`parameters-參數設定`,children:`parameters 參數設定`}),`
`]}),`
`,(0,x.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,x.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,x.jsx)(`thead`,{children:(0,x.jsxs)(`tr`,{className:`text-center`,children:[(0,x.jsx)(`td`,{children:`option`}),(0,x.jsx)(`td`,{children:`default`}),(0,x.jsx)(`td`,{children:`type`}),(0,x.jsx)(`td`,{children:`descriptions`})]})}),(0,x.jsxs)(`tbody`,{children:[(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`font-bold`,children:`paths`}),(0,x.jsx)(`td`,{children:`[]`}),(0,x.jsx)(`td`,{children:`Array`}),(0,x.jsxs)(`td`,{children:[`路徑清單 `,(0,x.jsx)(t.code,{children:`[{ label, href?, handler? }]`}),`，渲染規則見下方`]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`font-bold`,children:`theme`}),(0,x.jsx)(`td`,{children:`var(--stx-system-primary)`}),(0,x.jsx)(`td`,{children:`string`}),(0,x.jsxs)(`td`,{children:[`主題色（`,(0,x.jsx)(t.strong,{children:`尚未實作`}),`）`]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`font-bold`,children:`size`}),(0,x.jsx)(`td`,{children:`"md"`}),(0,x.jsx)(`td`,{children:`string`}),(0,x.jsxs)(`td`,{children:[`尺寸（`,(0,x.jsx)(t.strong,{children:`尚未實作`}),`）`]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`font-bold`,children:`separator`}),(0,x.jsx)(`td`,{children:`"/"`}),(0,x.jsx)(`td`,{children:`string`}),(0,x.jsxs)(`td`,{children:[`分隔符號（`,(0,x.jsx)(t.strong,{children:`尚未實作`}),`，目前固定由 CSS 顯示 `,(0,x.jsx)(t.code,{children:`/`}),`）`]})]})]})]})}),`
`,(0,x.jsx)(`br`,{}),`
`,(0,x.jsxs)(t.ul,{children:[`
`,(0,x.jsxs)(t.li,{children:[`
`,(0,x.jsx)(`span`,{className:`sb-unstyled font-black`,children:`paths`}),`
`,(0,x.jsx)(`span`,{className:`sb-unstyled data-type arr`,children:`Array`}),`
`,(0,x.jsx)(t.p,{children:`每一項依下列規則渲染：`}),`
`,(0,x.jsxs)(t.ul,{children:[`
`,(0,x.jsxs)(t.li,{children:[`最後一項一律視為`,(0,x.jsx)(t.strong,{children:`當前頁面`}),`，並以純文字表現。加上 `,(0,x.jsx)(t.code,{children:`aria-current="page"`}),` 與 `,(0,x.jsx)(t.code,{children:`.breadcrumb-item--current`}),`（忽略 href / handler）`]}),`
`,(0,x.jsxs)(t.li,{children:[`有 `,(0,x.jsx)(t.code,{children:`href`}),` : 視為  `,(0,x.jsx)(t.code,{children:`<a href>`}),` 連結`]}),`
`,(0,x.jsxs)(t.li,{children:[`有 `,(0,x.jsx)(t.code,{children:`handler`}),`（無 href）: 視為  `,(0,x.jsx)(t.code,{children:`<button class="breadcrumb-btn">`}),`，click 時呼叫 handler`]}),`
`,(0,x.jsx)(t.li,{children:`都不是 : 視為純文字`}),`
`]}),`
`,(0,x.jsx)(t.pre,{children:(0,x.jsx)(t.code,{className:`language-javascript`,children:`const crumbs = new Breadcrumbs({
  paths: [
    { label: "首頁", href: "/" },
    { label: "產品列表", handler: () => showList() },
    { label: "產品詳細內容" }, // 當前頁
  ],
});
`})}),`
`]}),`
`]}),`
`,(0,x.jsx)(`br`,{}),`
`,(0,x.jsxs)(t.blockquote,{children:[`
`,(0,x.jsx)(t.h3,{id:`static-methods-靜態方法`,children:`static methods 靜態方法`}),`
`]}),`
`,(0,x.jsx)(`span`,{className:`sb-unstyled methods`,children:`Breadcrumbs.throughPath(currentEl, options)`}),`
`,(0,x.jsxs)(t.p,{children:[`從 `,(0,x.jsx)(t.code,{children:`currentEl`}),` 開始往上遍歷祖先節點，收集帶有指定 attribute 的節點作為路徑（由外到內排列），並回傳新的 `,(0,x.jsx)(t.code,{children:`Breadcrumbs`}),` instance。`]}),`
`,(0,x.jsxs)(t.ul,{children:[`
`,(0,x.jsxs)(t.li,{children:[(0,x.jsx)(t.strong,{children:`Parameters`}),`
`,(0,x.jsxs)(t.ul,{children:[`
`,(0,x.jsxs)(t.li,{children:[(0,x.jsx)(t.code,{children:`currentEl`}),` : `,(0,x.jsx)(t.code,{children:`HTMLElement`}),`，目前所在的最深層節點（本身有 attribute 的話也會列入）`]}),`
`,(0,x.jsxs)(t.li,{children:[(0,x.jsx)(t.code,{children:`options.attr`}),` : 識別節點用的 attribute 名稱，預設 `,(0,x.jsx)(t.code,{children:`"data-route"`}),`；attribute 的值即為顯示文字`]}),`
`,(0,x.jsxs)(t.li,{children:[(0,x.jsx)(t.code,{children:`options.onNavigate`}),` : `,(0,x.jsx)(t.code,{children:`(el) => void`}),`，點擊非當前頁時呼叫，參數為對應的節點。沒有提供時，所有項目都只顯示純文字`]}),`
`]}),`
`]}),`
`,(0,x.jsxs)(t.li,{children:[(0,x.jsx)(t.strong,{children:`Returns`}),` `,(0,x.jsx)(t.code,{children:`Breadcrumbs`})]}),`
`]}),`
`,(0,x.jsxs)(t.blockquote,{children:[`
`,(0,x.jsxs)(t.p,{children:[(0,x.jsx)(t.code,{children:`throughPath()`}),` 只會傳入 `,(0,x.jsx)(t.code,{children:`paths`}),`，其他設定一律使用預設值。`]}),`
`]}),`
`,(0,x.jsx)(t.pre,{children:(0,x.jsx)(t.code,{className:`language-html`,children:`<section data-route="首頁">
  <section data-route="產品列表">
    <section data-route="產品詳細" id="current"></section>
  </section>
</section>
`})}),`
`,(0,x.jsx)(t.pre,{children:(0,x.jsx)(t.code,{className:`language-javascript`,children:`const crumbs = Breadcrumbs.throughPath(document.getElementById("current"), {
  onNavigate: (el) => console.log("切換到", el.dataset.route),
});
// 首頁 / 產品列表 / 產品詳細
`})}),`
`,(0,x.jsx)(`br`,{}),`
`,(0,x.jsxs)(t.blockquote,{children:[`
`,(0,x.jsx)(t.h3,{id:`properties-內部屬性`,children:`properties 內部屬性`}),`
`]}),`
`,(0,x.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,x.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,x.jsx)(`thead`,{children:(0,x.jsxs)(`tr`,{className:`text-center`,children:[(0,x.jsx)(`td`,{children:`property`}),(0,x.jsx)(`td`,{children:`default`}),(0,x.jsx)(`td`,{children:`type`}),(0,x.jsx)(`td`,{children:`descriptions`})]})}),(0,x.jsxs)(`tbody`,{children:[(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`font-bold`,children:`UItype`}),(0,x.jsx)(`td`,{children:`"Breadcrumbs"`}),(0,x.jsx)(`td`,{children:`string`}),(0,x.jsx)(`td`,{children:`元件名稱`})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`font-bold`,children:`_config`}),(0,x.jsx)(`td`,{children:`-`}),(0,x.jsx)(`td`,{children:`Object`}),(0,x.jsx)(`td`,{children:`合併預設值後的設定`})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`font-bold`,children:`el`}),(0,x.jsx)(`td`,{children:(0,x.jsx)(t.code,{children:`<div class="breadcrumb">`})}),(0,x.jsx)(`td`,{children:`HTMLElement`}),(0,x.jsxs)(`td`,{children:[`元件根節點（getter，繼承自 `,(0,x.jsx)(t.code,{children:`BaseComponent`}),`），內含 `,(0,x.jsx)(t.code,{children:`<ol class="breadcrumb-list">`})]})]})]})]})}),`
`,(0,x.jsx)(`br`,{}),`
`,(0,x.jsxs)(t.blockquote,{children:[`
`,(0,x.jsx)(t.h3,{id:`methods-方法`,children:`methods 方法`}),`
`]}),`
`,(0,x.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,x.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,x.jsx)(`thead`,{children:(0,x.jsxs)(`tr`,{className:`text-center`,children:[(0,x.jsx)(`td`,{children:`methods`}),(0,x.jsx)(`td`,{children:`descriptions`}),(0,x.jsx)(`td`,{children:`inherit`})]})}),(0,x.jsxs)(`tbody`,{children:[(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`font-bold`,children:(0,x.jsx)(t.code,{children:`Breadcrumbs.throughPath(currentEl, options)`})}),(0,x.jsx)(`td`,{children:`靜態方法，從 DOM 自動產生麵包屑`}),(0,x.jsx)(`td`,{})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{children:(0,x.jsx)(t.code,{children:`.destroy()`})}),(0,x.jsx)(`td`,{children:`移除所有 handler 的事件監聽`}),(0,x.jsx)(`td`,{children:(0,x.jsx)(t.code,{children:`BaseComponent`})})]})]})]})})]})}function b(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,x.jsx)(t,{...e,children:(0,x.jsx)(y,{...e})}):y(e)}var x;function S(){return(S=e((()=>{x=o(),c(),t()})))()}var C,w,T,E;function D(){return(D=e((()=>{v(),S(),C={title:`Components/Breadcrumbs`,tags:[`autodocs`],parameters:{docs:{source:{format:!0,language:`html`},page:b}},render:({...e})=>g({...e}),argTypes:{paths:{control:`object`,description:'麵包屑路徑清單。有 `href` → 渲染成 `<a>`；有 `handler` → 渲染成 `<button>` 並綁定 click；兩者都沒有 → 純文字。**最後一項一律視為當前頁**（純文字 + `aria-current="page"`），即使有 href/handler 也不會加上連結',table:{category:`configurations`,type:{summary:`Array<{ label: string, href?: string, handler?: (e) => void }>`},defaultValue:{summary:`[]`}}},theme:{control:!1,description:`主題色（**尚未實作**：目前設定不會影響樣式）`,table:{category:`configurations`,defaultValue:{summary:`var(--stx-system-primary)`},type:{summary:`string`}}},size:{control:!1,description:`尺寸（**尚未實作**）`,table:{category:`configurations`,defaultValue:{summary:`md`},type:{summary:`string`}}},separator:{control:!1,description:"分隔符號（**尚未實作**：目前固定由 CSS 顯示 `/`）",table:{category:`configurations`,defaultValue:{summary:`/`},type:{summary:`string`}}}},args:{paths:[{label:`首頁`,href:`/`},{label:`產品列表`,href:`/products`},{label:`產品詳細`,href:`/details`},{label:`產品詳細內容`}]}},w={args:{paths:[{label:`首頁`,href:`/`},{label:`產品列表`,href:`/products`},{label:`產品詳細`,href:`/details`},{label:`產品詳細內容`}]}},T={render:()=>_(),parameters:{controls:{disable:!0}}},E=[`Manual`,`ThroughPath`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    paths: [{
      label: "首頁",
      href: "/"
    }, {
      label: "產品列表",
      href: "/products"
    }, {
      label: "產品詳細",
      href: "/details"
    }, {
      label: "產品詳細內容"
    }]
  }
}`,...w.parameters?.docs?.source},description:{story:`手動傳入 paths 陣列`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => createBreadcrumbsFromElement(),
  //此 story 不使用 args，隱藏 Controls 面板
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...T.parameters?.docs?.source},description:{story:`使用 Breadcrumbs.throughPath() — 自動從巢狀 DOM 的 data-route 屬性產生路徑`,...T.parameters?.docs?.description}}}})))()}D();export{w as Manual,T as ThroughPath,E as __namedExportsOrder,C as default};