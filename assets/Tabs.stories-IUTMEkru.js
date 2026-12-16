import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,o as n,r,s as i,u as a}from"./blocks-gwT75y1v.js";import{s as o}from"./chunk-W22LQPXL-BFH_Bymq.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,o as u,r as d,t as f}from"./BaseCompo-Dty9CpKh.js";var p,m,h,g;function _(){return(_=e((()=>{u(),l(),p={orientation:`vertical`,placement:`top`,varient:``,theme:`var(--color-primary-500)`},m=class extends f{constructor(e={},t=[]){let n=document.createElement(`div`);n.classList.add(`tabs`),n.setAttribute(`role`,`tablist`),n.setAttribute(`tabindex`,`0`);let r=Object.assign({},p,e);super(n,r.theme),this.UItype=`Tabs`,this._config=r,this.tablist=t.map((e,t)=>new h(e,t)),this.panel=new g(t.map(e=>e.content)),this.activeTabIndex=this._checkActive(t),this._createTabs(),this._bindEvent()}_checkActive(e){let t=e.findIndex(e=>e.active);return t<0?1:++t}render(){d.setProp(this.el,`--theme`,this._theme)}_createTabs(){this.render();let e=this._config.orientation===`vertical`,t=this._config.placement===`start`||this._config.placement===`top`;e?t?this.el.classList.add(`flex-col`):this.el.classList.add(`flex-col-reverse`):(this.el.classList.add(`flex`),t||this.el.classList.add(`flex-row-reverse`)),this.setActiveTab(this.activeTabIndex),this.el.setAttribute(`aria-orientation`,this._config.orientation);let n=document.createElement(`div`);n.classList.add(`tab-list`),n.append(...this.tablist.map(e=>e.el)),this.el.append(n,this.panel.el)}_bindEvent(){this.onevent(this.el,`click`,e=>{let t=e.target.closest(`[role="tab"]`);t&&this.el.contains(t)&&this.setActiveTab(t.dataset.tabindex)})}setActiveTab(e){let t=Number(e);!Number.isInteger(t)||t<1||t>this.tablist.length?console.warn(`Tabs：tab 序號 ${e} 不存在（範圍 1 ~ ${this.tablist.length}）`):(this.activeTabIndex=t,this.tablist.forEach(e=>{let n=e.tabIndex===t;e.activeState=n,n?(e.el.dataset.tabselected=``,e.el.setAttribute(`aria-selected`,`true`)):(delete e.el.dataset.tabselected,e.el.setAttribute(`aria-selected`,`false`))}),this.panel.panels.forEach(e=>{let n=Number(e.dataset.panelindex);t===n?e.classList.remove(`hidden`):e.classList.add(`hidden`)}))}},h=class extends f{constructor({title:e,content:t,active:n},r){let i=document.createElement(`button`);i.type=`button`,super(i),this.UItype=`tab-item`,this.tabTitle=e,this.tabIndex=++r,this.panel=t,this.activeState=!!n,this._createTab()}_createTab(){let e=this.el,t=document.createElement(`div`);return e.classList.add(`tab-item`),e.setAttribute(`role`,`tab`),t.textContent=this.tabTitle,t.classList.add(`pointer-events-none`),e.appendChild(t),e.setAttribute(`data-tabindex`,this.tabIndex),e}},g=class extends f{constructor(e){let t=document.createElement(`div`);super(t),this.UItype=`Panel`,this.panels=e.map((e,t)=>{let n=document.createElement(`div`);return n.classList.add(`panel`),n.setAttribute(`role`,`tabpanel`),n.setAttribute(`data-panelindex`,++t),e instanceof Node?n.appendChild(e):n.textContent=e??``,n}),this.contents=e,this._createPanel()}_createPanel(){let e=this.el;return e.classList.add(`panel-container`),e.append(...this.panels),e}}})))()}var v;function y(){return(y=e((()=>{_(),v=({orientation:e,placement:t,theme:n,title:r,content:i,active:a})=>{let o=document.createElement(`div`);o.className=`mx-auto grid place-items-center`;let s=new m({orientation:e,placement:t,theme:n},[{title:`Tab 1`,content:`Content 1`},{title:r,content:i,active:a},{title:`Tab 3`,content:`Content 3`}]);return o.appendChild(s.el),o}})))()}function b(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(n,{isTemplate:!0,title:`How to use Tabs`}),`
`,(0,S.jsx)(a,{}),`
`,(0,S.jsx)(t.p,{children:`適用 : 頁籤切換；點擊 tab 標題時切換顯示對應的 panel 內容。`}),`
`,(0,S.jsx)(i,{}),`
`,(0,S.jsx)(t.h1,{id:`controls`,children:`Controls`}),`
`,(0,S.jsxs)(t.p,{children:[(0,S.jsx)(t.code,{children:`configurations`}),` 分類為初始化時傳入的 `,(0,S.jsx)(t.code,{children:`config`}),` 參數；`,(0,S.jsx)(t.code,{children:`tabs configurations`}),` 分類為單一 tab 物件的屬性，此處只用範例中的第 2 個 tab 示意（Tab 1、Tab 3 固定）。`]}),`
`,(0,S.jsx)(r,{}),`
`,(0,S.jsx)(t.hr,{}),`
`,(0,S.jsx)(t.h1,{id:`usage-api`,children:`Usage API`}),`
`,(0,S.jsxs)(t.p,{children:[`使用`,(0,S.jsx)(t.code,{children:`new`}),`關鍵字初始化一個`,(0,S.jsx)(t.code,{children:`Tabs`}),`元件，帶入 `,(0,S.jsx)(t.code,{children:`config`}),` 設定參數與 `,(0,S.jsx)(t.code,{children:`tabs`}),` 頁籤陣列，再把 `,(0,S.jsx)(t.code,{children:`.el`}),` 放進畫面。`]}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-javascript`,children:`const tabs = new Tabs(config, tabs);
container.appendChild(tabs.el);
`})}),`
`,(0,S.jsxs)(t.blockquote,{children:[`
`,(0,S.jsx)(t.h3,{id:`parameters-參數設定`,children:`parameters 參數設定`}),`
`]}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[`
`,(0,S.jsx)(`span`,{className:`sb-unstyled font-black`,children:`config`}),`
`,(0,S.jsx)(`span`,{className:`sb-unstyled data-type`,children:`object`}),`
`,(0,S.jsxs)(t.p,{children:[`各屬性的型別及說明可參考上方`,(0,S.jsx)(t.strong,{children:`Controls區塊`})]}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-javascript`,children:`// 以下為預設值
const config = {
  orientation: "vertical", //排列方向：vertical | horizontal
  placement: "top",        //tab list 位置：top | bottom | start | end
  varient: "",             //保留欄位，目前沒有作用
  theme: "var(--color-primary-500)", //主題色，寫入根元素的 --theme
};
`})}),`
`,(0,S.jsx)(`br`,{}),`
`,(0,S.jsxs)(`div`,{className:`sb-unstyled note-msg`,children:[(0,S.jsx)(`span`,{children:`orientation 與 placement 說明 : `}),(0,S.jsxs)(`p`,{children:[(0,S.jsx)(t.strong,{children:`vertical`}),`：tab list 與 panel 上下排列，tab 標題橫向並排；`,(0,S.jsx)(t.code,{children:`placement`}),` 為 top / start 時 tab list 在上方，bottom / end 時在下方。`]}),(0,S.jsxs)(`p`,{children:[(0,S.jsx)(t.strong,{children:`horizontal`}),`：tab list 與 panel 左右排列，tab 標題直向堆疊；`,(0,S.jsx)(t.code,{children:`placement`}),` 為 start / top 時 tab list 在左側，end / bottom 時在右側。`]})]}),`
`,(0,S.jsx)(`br`,{}),`
`]}),`
`,(0,S.jsxs)(t.li,{children:[`
`,(0,S.jsx)(`span`,{className:`sb-unstyled font-black`,children:`tabs`}),`
`,(0,S.jsx)(`span`,{className:`sb-unstyled data-type`,children:`array`}),`
`,(0,S.jsx)(t.p,{children:`頁籤設定陣列，每個元素代表一組 tab 與 panel，陣列順序即顯示順序。`}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-javascript`,children:`const tabs = [
  { title: "Tab 1", content: "Content 1" },
  { title: "Tab 2", content: document.createElement("div"), active: true },
  { title: "Tab 3", content: "Content 3" },
];
`})}),`
`,(0,S.jsx)(`br`,{}),`
`,(0,S.jsxs)(t.p,{children:[`每個 tab `,(0,S.jsx)(`span`,{className:`sb-unstyled data-type`,children:`object`}),` 都可以設定以下屬性 :`]}),`
`,(0,S.jsx)(`div`,{className:`sb-unstyled table-container`,children:(0,S.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{className:`text-center`,children:[(0,S.jsx)(`td`,{children:`property`}),(0,S.jsx)(`td`,{children:`default`}),(0,S.jsx)(`td`,{children:`type`}),(0,S.jsx)(`td`,{children:`descriptions`})]})}),(0,S.jsxs)(`tbody`,{children:[(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`title`}),(0,S.jsx)(`td`,{className:`text-center`,children:`-`}),(0,S.jsx)(`td`,{className:`text-center`,children:`string`}),(0,S.jsx)(`td`,{children:`tab 標題文字`})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`content`}),(0,S.jsx)(`td`,{className:`text-center`,children:`-`}),(0,S.jsx)(`td`,{className:`text-center`,children:`string / Node`}),(0,S.jsxs)(`td`,{children:[`panel 內容；DOM 節點（HTMLElement 等 Node）會直接放入 panel，其他值則以文字（`,(0,S.jsx)(t.code,{children:`textContent`}),`）顯示，未設定時為空白`]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`active`}),(0,S.jsx)(`td`,{className:`text-center`,children:`false`}),(0,S.jsx)(`td`,{className:`text-center`,children:`boolean`}),(0,S.jsxs)(`td`,{children:[`是否為預設顯示的 tab；有多個 `,(0,S.jsx)(t.code,{children:`true`}),` 時只取第一個，全部沒設定時預設顯示第 1 個`]})]})]})]})}),`
`,(0,S.jsx)(`br`,{}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-html`,children:`<!-- 產生的 DOM 結構（vertical / top） -->
<div class="tabs flex-col" role="tablist" tabindex="0" aria-orientation="vertical" style="--theme: ...">
  <div class="tab-list">
    <button type="button" class="tab-item" role="tab" data-tabindex="1" aria-selected="true" data-tabselected>
      <div class="pointer-events-none">Tab 1</div>
    </button>
    <button type="button" class="tab-item" role="tab" data-tabindex="2" aria-selected="false">
      <div class="pointer-events-none">Tab 2</div>
    </button>
  </div>
  <div class="panel-container">
    <div class="panel" role="tabpanel" data-panelindex="1">Content 1</div>
    <div class="panel hidden" role="tabpanel" data-panelindex="2">Content 2</div>
  </div>
</div>
`})}),`
`]}),`
`]}),`
`,(0,S.jsx)(`br`,{}),`
`,(0,S.jsx)(t.hr,{}),`
`,(0,S.jsxs)(t.blockquote,{children:[`
`,(0,S.jsx)(t.h3,{id:`properties-內部屬性`,children:`properties 內部屬性`}),`
`,(0,S.jsx)(`span`,{className:`sb-unstyled data-type readonly`,children:`Read-only`}),`
`,(0,S.jsxs)(`span`,{className:`sb-unstyled`,children:[`切換頁籤請使用 `,(0,S.jsx)(t.code,{children:`setActiveTab()`}),` 方法`]}),`
`]}),`
`,(0,S.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,S.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{className:`text-center`,children:[(0,S.jsx)(`td`,{children:`property`}),(0,S.jsx)(`td`,{children:`default`}),(0,S.jsx)(`td`,{children:`type`}),(0,S.jsx)(`td`,{children:`descriptions`})]})}),(0,S.jsxs)(`tbody`,{children:[(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold`,children:`UItype`}),(0,S.jsx)(`td`,{children:`Tabs`}),(0,S.jsx)(`td`,{children:`string`}),(0,S.jsxs)(`td`,{children:[`繼承自`,(0,S.jsx)(t.code,{children:`BaseComponent`}),`的屬性，代表該元件名稱`]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold`,children:`_config`}),(0,S.jsxs)(`td`,{children:[(0,S.jsx)(t.code,{children:`config`}),`參數`]}),(0,S.jsx)(`td`,{children:`object`}),(0,S.jsxs)(`td`,{children:[`預設值與傳入 `,(0,S.jsx)(t.code,{children:`config`}),` 合併後的設定`]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold`,children:`tablist`}),(0,S.jsx)(`td`,{children:`[]`}),(0,S.jsx)(`td`,{children:`array`}),(0,S.jsxs)(`td`,{children:[`多個 `,(0,S.jsx)(t.a,{href:`#TabItem`,children:(0,S.jsx)(t.code,{children:`TabItem`})}),` 元件，依 `,(0,S.jsx)(t.code,{children:`tabs`}),` 陣列順序建立`]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold`,children:`panel`}),(0,S.jsx)(`td`,{children:(0,S.jsx)(t.code,{children:`Panel`})}),(0,S.jsx)(`td`,{children:`Object`}),(0,S.jsxs)(`td`,{children:[(0,S.jsx)(t.a,{href:`#Panel`,children:(0,S.jsx)(t.code,{children:`Panel`})}),` 元件，包含所有 panel 節點`]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold`,children:`activeTabIndex`}),(0,S.jsx)(`td`,{children:`1`}),(0,S.jsx)(`td`,{children:`number`}),(0,S.jsxs)(`td`,{children:[`目前顯示中的 tab 序號（`,(0,S.jsx)(t.strong,{children:`從 1 開始`}),`）`]})]})]})]})}),`
`,(0,S.jsx)(`br`,{}),`
`,(0,S.jsxs)(t.blockquote,{children:[`
`,(0,S.jsx)(t.h3,{id:`methods-方法`,children:`methods 方法`}),`
`,(0,S.jsx)(t.p,{children:`提供外部控制方法調整內部屬性值`}),`
`]}),`
`,(0,S.jsx)(`p`,{className:`sb-unstyled font-bold text-yellow-500`,children:`Quick reference`}),`
`,(0,S.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,S.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{className:`text-center`,children:[(0,S.jsx)(`td`,{children:`methods`}),(0,S.jsx)(`td`,{children:`descriptions`}),(0,S.jsx)(`td`,{children:`inherit`})]})}),(0,S.jsxs)(`tbody`,{children:[(0,S.jsxs)(`tr`,{children:[(0,S.jsxs)(`td`,{children:[(0,S.jsx)(t.code,{children:`.el`}),`（getter）`]}),(0,S.jsxs)(`td`,{children:[`取得 Tabs 根節點 `,(0,S.jsx)(t.code,{children:`<div class="tabs"/>`})]}),(0,S.jsx)(`td`,{children:(0,S.jsx)(t.code,{children:`BaseComponent`})})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{children:(0,S.jsx)(t.code,{children:`.setActiveTab(index)`})}),(0,S.jsx)(`td`,{children:`切換顯示指定序號的 tab 與 panel`}),(0,S.jsx)(`td`,{})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{children:(0,S.jsx)(t.code,{children:`.setTheme(color)`})}),(0,S.jsx)(`td`,{children:`更改主題色`}),(0,S.jsx)(`td`,{children:(0,S.jsx)(t.code,{children:`BaseComponent`})})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{children:(0,S.jsx)(t.code,{children:`.destroy()`})}),(0,S.jsx)(`td`,{children:`移除元件綁定的事件`}),(0,S.jsx)(`td`,{children:(0,S.jsx)(t.code,{children:`BaseComponent`})})]})]})]})}),`
`,(0,S.jsxs)(t.p,{children:[`以下範例中的 `,(0,S.jsx)(t.code,{children:`tabs`}),` 為 `,(0,S.jsx)(t.code,{children:`new Tabs(...)`}),` 建立的 instance。`]}),`
`,(0,S.jsx)(`span`,{className:`sb-unstyled methods`,children:`.el`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Returns`}),`
回傳主元件的DOM節點(HTMLElement) - `,(0,S.jsx)(t.code,{children:`<div class="tabs"/>`})]}),`
`]}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-javascript`,children:`container.appendChild(tabs.el);
`})}),`
`,(0,S.jsx)(`span`,{className:`sb-unstyled methods`,children:`.setActiveTab(index)`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Parameters`}),`
傳入要顯示的 tab 序號（`,(0,S.jsx)(t.strong,{children:`從 1 開始`}),`，number 或數字字串皆可）。會更新 `,(0,S.jsx)(t.code,{children:`activeTabIndex`}),`、各 tab 的 `,(0,S.jsx)(t.code,{children:`aria-selected`}),` / `,(0,S.jsx)(t.code,{children:`data-tabselected`}),`，並隱藏其他 panel（加上 `,(0,S.jsx)(t.code,{children:`hidden`}),` class）。`]}),`
`]}),`
`,(0,S.jsx)(`div`,{className:`sb-unstyled alert-msg`,children:`傳入不存在的序號（超出 1 ~ tab 數量，或不是整數）時不會切換，並在 console 顯示警告。`}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-javascript`,children:`tabs.setActiveTab(2); //顯示第 2 個 tab
`})}),`
`,(0,S.jsx)(`span`,{className:`sb-unstyled methods`,children:`.setTheme(color)`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Parameters`}),`
傳入任一 CSS 色彩值（HEX、`,(0,S.jsx)(t.code,{children:`var(--color-...)`}),` 等），更新根元素的 `,(0,S.jsx)(t.code,{children:`--theme`}),`。`]}),`
`]}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-javascript`,children:`tabs.setTheme("#8ecb28");
`})}),`
`,(0,S.jsxs)(t.p,{children:[(0,S.jsx)(`span`,{className:`sb-unstyled methods`,children:`.destroy()`}),`
移除元件綁定的所有事件（tab 的點擊切換），不會移除 DOM 節點。`]}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-javascript`,children:`tabs.destroy();
tabs.el.remove();
`})}),`
`,(0,S.jsx)(t.hr,{}),`
`,(0,S.jsx)(t.h1,{id:`子元件`,children:`子元件`}),`
`,(0,S.jsx)(`div`,{className:`sb-unstyled alert-msg`,children:`由 Tabs 內部建立，不會直接操作，僅列出參考用`}),`
`,(0,S.jsx)(`br`,{}),`
`,(0,S.jsx)(`h3`,{id:`TabItem`,children:`TabItem`}),`
`,(0,S.jsxs)(t.p,{children:[`單一 tab 標題按鈕，根元素為 `,(0,S.jsx)(t.code,{children:`<button type="button" class="tab-item" role="tab"/>`}),`；設定 `,(0,S.jsx)(t.code,{children:`type="button"`}),`，放在 `,(0,S.jsx)(t.code,{children:`<form/>`}),` 裡也不會觸發送出。`]}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsx)(t.li,{children:(0,S.jsx)(t.strong,{children:`properties 屬性`})}),`
`]}),`
`,(0,S.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,S.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{className:`text-center`,children:[(0,S.jsx)(`td`,{children:`property`}),(0,S.jsx)(`td`,{children:`default`}),(0,S.jsx)(`td`,{children:`type`}),(0,S.jsx)(`td`,{children:`descriptions`})]})}),(0,S.jsxs)(`tbody`,{children:[(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`UItype`}),(0,S.jsx)(`td`,{className:`text-center`,children:`tab-item`}),(0,S.jsx)(`td`,{className:`text-center`,children:`string`}),(0,S.jsxs)(`td`,{children:[`繼承自`,(0,S.jsx)(t.code,{children:`BaseComponent`}),`的屬性，代表該元件名稱`]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`tabTitle`}),(0,S.jsx)(`td`,{className:`text-center`,children:`-`}),(0,S.jsx)(`td`,{className:`text-center`,children:`string`}),(0,S.jsxs)(`td`,{children:[`tab 標題文字（= `,(0,S.jsx)(t.code,{children:`title`}),`）`]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`tabIndex`}),(0,S.jsx)(`td`,{className:`text-center`,children:`-`}),(0,S.jsx)(`td`,{className:`text-center`,children:`number`}),(0,S.jsxs)(`td`,{children:[`tab 序號（從 1 開始），同時寫入按鈕的 `,(0,S.jsx)(t.code,{children:`data-tabindex`})]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`panel`}),(0,S.jsx)(`td`,{className:`text-center`,children:`-`}),(0,S.jsx)(`td`,{className:`text-center`,children:`string / HTMLElement`}),(0,S.jsxs)(`td`,{children:[`對應的 panel 內容（= `,(0,S.jsx)(t.code,{children:`content`}),`）`]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`activeState`}),(0,S.jsx)(`td`,{className:`text-center`,children:`false`}),(0,S.jsx)(`td`,{className:`text-center`,children:`boolean`}),(0,S.jsxs)(`td`,{children:[`是否為選取狀態，`,(0,S.jsx)(t.code,{children:`setActiveTab()`}),` 時會更新`]})]})]})]})}),`
`,(0,S.jsx)(`br`,{}),`
`,(0,S.jsx)(t.hr,{}),`
`,(0,S.jsx)(`h3`,{id:`Panel`,children:`Panel`}),`
`,(0,S.jsxs)(t.p,{children:[`所有 panel 的容器，根元素為 `,(0,S.jsx)(t.code,{children:`<div class="panel-container"/>`}),`，每個 panel 為 `,(0,S.jsx)(t.code,{children:`<div class="panel" role="tabpanel"/>`}),`。`]}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsx)(t.li,{children:(0,S.jsx)(t.strong,{children:`properties 屬性`})}),`
`]}),`
`,(0,S.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,S.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{className:`text-center`,children:[(0,S.jsx)(`td`,{children:`property`}),(0,S.jsx)(`td`,{children:`default`}),(0,S.jsx)(`td`,{children:`type`}),(0,S.jsx)(`td`,{children:`descriptions`})]})}),(0,S.jsxs)(`tbody`,{children:[(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`UItype`}),(0,S.jsx)(`td`,{className:`text-center`,children:`Panel`}),(0,S.jsx)(`td`,{className:`text-center`,children:`string`}),(0,S.jsxs)(`td`,{children:[`繼承自`,(0,S.jsx)(t.code,{children:`BaseComponent`}),`的屬性，代表該元件名稱`]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`panels`}),(0,S.jsx)(`td`,{className:`text-center`,children:`[]`}),(0,S.jsx)(`td`,{className:`text-center`,children:`array`}),(0,S.jsxs)(`td`,{children:[`所有 panel 節點（HTMLElement），各自帶有從 1 開始的 `,(0,S.jsx)(t.code,{children:`data-panelindex`})]})]}),(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{className:`font-bold text-center`,children:`contents`}),(0,S.jsx)(`td`,{className:`text-center`,children:`[]`}),(0,S.jsx)(`td`,{className:`text-center`,children:`array`}),(0,S.jsxs)(`td`,{children:[`所有 tab 的 `,(0,S.jsx)(t.code,{children:`content`}),` 陣列，與 `,(0,S.jsx)(t.code,{children:`panels`}),` 一對一對應`]})]})]})]})}),`
`,(0,S.jsx)(`br`,{})]})}function x(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,S.jsx)(t,{...e,children:(0,S.jsx)(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=o(),c(),t()})))()}var w,T,E,D,O,k;function A(){return(A=e((()=>{y(),C(),{fn:w,expect:T}=__STORYBOOK_MODULE_TEST__,{action:E}=__STORYBOOK_MODULE_ACTIONS__,D={title:`Components/Tabs`,tags:[`autodocs`],parameters:{docs:{source:{format:!0,language:`html`},page:x}},render:({...e})=>v({...e}),argTypes:{orientation:{control:`select`,options:[`vertical`,`horizontal`],description:`tabs元件排列方向`,table:{category:`configurations`,type:{summary:`string`},defaultValue:{summary:`vertical`}}},placement:{control:`select`,options:[`top`,`bottom`,`start`,`end`],description:`Tab list位置`,table:{category:`configurations`,defaultValue:{summary:`top`},type:{summary:`string`}}},theme:{control:`color`,description:`主題色系（寫入根元素的 --theme）`,table:{category:`configurations`,defaultValue:{summary:`var(--color-primary-500)`},type:{summary:`string`}}},title:{control:`text`,description:`tab 標題文字`,table:{category:`tabs configurations`,defaultValue:{summary:`-`},type:{summary:`string`}}},content:{control:`text`,description:`panel內容`,table:{category:`tabs configurations`,defaultValue:{summary:`-`},type:{summary:`string | HTMLElement`}}},active:{control:`boolean`,description:`預設顯示`,table:{category:`tabs configurations`,defaultValue:{summary:`false`},type:{summary:`boolean`}}}},args:{orientation:`vertical`,placement:`top`,theme:`var(--color-primary-500)`,title:`custom Tab 2`,content:`custom content 2`,active:!1}},O={args:{orientation:`vertical`,placement:`top`,theme:`var(--color-primary-500)`,title:`custom Tab 2`,content:`custom content 2`,active:!1},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`tab`,{name:`Tab 3`});await t.click(n),await T(n).toHaveAttribute(`aria-selected`,`true`),await T(e.getByText(`Content 3`)).not.toHaveClass(`hidden`),await T(e.getByText(`Content 1`)).toHaveClass(`hidden`)}},k=[`Tabs`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: "vertical",
    placement: "top",
    theme: "var(--color-primary-500)",
    title: "custom Tab 2",
    content: "custom content 2",
    active: false
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    // 點擊 Tab 3 後應切換為選取狀態，並只顯示對應的 panel
    const tab3 = canvas.getByRole("tab", {
      name: "Tab 3"
    });
    await userEvent.click(tab3);
    await expect(tab3).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("Content 3")).not.toHaveClass("hidden");
    await expect(canvas.getByText("Content 1")).toHaveClass("hidden");
  }
}`,...O.parameters?.docs?.source}}}})))()}A();export{O as Tabs,k as __namedExportsOrder,D as default};