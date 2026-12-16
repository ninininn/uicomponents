import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,o as n,r,s as i,u as a}from"./blocks-gwT75y1v.js";import{s as o}from"./chunk-W22LQPXL-BFH_Bymq.js";import{i as s,r as c}from"./react-DITjJg24.js";import{a as l,i as u,s as d}from"./Utils-UtpDOmh6.js";import{i as f,n as p,o as m,r as h,t as g}from"./BaseCompo-Dty9CpKh.js";var _,v,y,b,x;function S(){return(S=e((()=>{p(),m(),l(),_={label:`選單`,placement:`bottom`,align:`start`,offset:8,duration:150,content:null,items:null,closeOnSelect:!0,closeOnOutside:!0,closeOnEsc:!0,theme:`var(--color-primary-500)`,onShow:null,onHide:null,onSelect:null},v=[`top`,`bottom`,`left`,`right`],y=[`start`,`center`,`end`],b=/^data:image\/(png|jpe?g|gif|webp);/i,x=class extends g{constructor(...e){let{element:t,options:n}=f(e,`button`),r=Object.assign({},_,n),i=h.create(`div`);h.addClass(i,[`dropdown`]),t.parentNode&&t.before(i),i.appendChild(t),super(i,r.theme),this.UItype=`Dropdown`,this._config=r,this._trigger=t,this._isOpen=!1,this._id=`dropdown-${d()}`,this._panel=h.create(`div`),this._init(e[0]instanceof HTMLElement),this.render(),this._bindEvent()}get panel(){return this._panel}get trigger(){return this._trigger}get isOpen(){return this._isOpen}_init(e){let t=this._trigger;e||(t.type=`button`,h.addClass(t,[`btn`]),h.setText(t,String(this._config.label??``))),h.addClass(t,[`dropdown-trigger`]),h.setAttr(t,`aria-haspopup`,`true`),h.setAttr(t,`aria-expanded`,`false`),h.setAttr(t,`aria-controls`,this._id),h.addClass(this._panel,[`dropdown-panel`]),this._panel.id=this._id,h.setDataAttr(this._panel,`state`,`closed`),this.el.appendChild(this._panel)}_bindEvent(){this.onevent(this._trigger,`click`,e=>{e.preventDefault(),this.toggle()}),this.onevent(this._panel,`click`,e=>{let t=e.target.closest(`.dropdown-menu-item`);if(!t||!this._panel.contains(t)||t.disabled)return;let n=Number(t.dataset.index),r=this._items[n];r&&(u(r.handler,`func`)&&r.handler.call(this,e,r),this._callHook(`onSelect`,r,e),this._config.closeOnSelect&&this.hide())}),this.onClickOutside(this.el,()=>{this._config.closeOnOutside&&this.hide()}),this.onevent(document,`keydown`,e=>{this._isOpen&&(e.key===`Escape`&&this._config.closeOnEsc?(this.hide(),this._trigger.focus()):(e.key===`ArrowDown`||e.key===`ArrowUp`)&&this._moveFocus(e.key===`ArrowDown`?1:-1,e))})}_moveFocus(e,t){let n=Array.from(this._panel.querySelectorAll(`.dropdown-menu-item:not(:disabled)`));if(n.length===0)return;t.preventDefault();let r=n.indexOf(document.activeElement);n[r===-1?e>0?0:n.length-1:(r+e+n.length)%n.length].focus()}render(){let e=this._config;v.includes(e.placement)||(console.warn(`[Dropdown] 不支援的 placement：${e.placement}，改用 bottom`),e.placement=`bottom`),y.includes(e.align)||(console.warn(`[Dropdown] 不支援的 align：${e.align}，改用 start`),e.align=`start`),h.setProp(this.el,`--theme`,this._theme||_.theme),h.setProp(this.el,`--dropdown-offset`,`${Number(e.offset)||0}px`),h.setProp(this.el,`--dropdown-duration`,`${Number(e.duration)||0}ms`),h.setDataAttr(this._panel,`placement`,e.placement),h.setDataAttr(this._panel,`align`,e.align),this._panel.replaceChildren();let t=this._createContent(e.content);t&&this._panel.appendChild(t);let n=this._createMenu(e.items);n&&this._panel.appendChild(n),h.setAttr(this._panel,`role`,t?`dialog`:`menu`)}_createContent(e){if(e==null||e===``)return null;let t=h.create(`div`);if(h.addClass(t,[`dropdown-content`]),e instanceof Node)t.appendChild(e);else if(u(e,`string`)||u(e,`num`))h.setText(t,String(e));else return console.warn(`[Dropdown] content 只接受 Node 或 string，已忽略`),null;return t}_createMenu(e){if(this._items=Array.isArray(e)?e:[],this._items.length===0)return null;let t=h.create(`ul`);return h.addClass(t,[`dropdown-menu`]),h.setAttr(t,`role`,`none`),this._items.forEach((e,n)=>{if(!e||typeof e!=`object`)return;let r=h.create(`li`);h.setAttr(r,`role`,`none`);let i=h.create(`button`);i.type=`button`,h.addClass(i,[`dropdown-menu-item`]),h.setAttr(i,`role`,`menuitem`),h.setDataAttr(i,`index`,String(n)),i.disabled=!!e.disabled;let a=this._createIcon(e.icon);a&&i.appendChild(a);let o=h.create(`span`);h.setText(o,String(e.text??``)),i.appendChild(o),r.appendChild(i),t.appendChild(r)}),t}_createIcon(e){if(!e)return null;if(e instanceof Element)return h.addClass(e,[`dropdown-icon`]),e;if(u(e,`string`)&&this._isSafeUrl(e)){let t=h.create(`img`);return t.alt=``,t.src=e,h.addClass(t,[`dropdown-icon`]),t}return console.warn(`[Dropdown] icon 不是允許的元素或安全的圖片網址，已略過`),null}_isSafeUrl(e){let t=e.trim();if(/^data:/i.test(t))return b.test(t);try{let e=new URL(t,window.location.href);return e.protocol===`http:`||e.protocol===`https:`}catch{return!1}}_callHook(e,...t){let n=this._config[e];u(n,`func`)&&n.call(this,...t)}show(){this._isOpen||(this._isOpen=!0,h.setDataAttr(this._panel,`state`,`open`),h.setAttr(this._trigger,`aria-expanded`,`true`),this._callHook(`onShow`))}hide(){this._isOpen&&(this._isOpen=!1,h.setDataAttr(this._panel,`state`,`closed`),h.setAttr(this._trigger,`aria-expanded`,`false`),this._callHook(`onHide`))}toggle(){this._isOpen?this.hide():this.show()}setContent(e){this._config.content=e,this.render()}setItems(e){this._config.items=e,this.render()}setPlacement(e,t=this._config.align){this._config.placement=e,this._config.align=t,this.render()}destroy(){super.destroy(),this.el.remove()}}})))()}function C(){let e=document.createElement(`div`);e.classList.add(`grid`,`gap-1`,`max-w-60`);let t=document.createElement(`strong`);t.textContent=`自訂內容`;let n=document.createElement(`p`);return n.textContent=`content 可傳入任意 Node，string 則一律以純文字顯示。`,e.append(t,n),e}var w,T,E;function D(){return(D=e((()=>{S(),w=[{text:`編輯`,value:`edit`},{text:`複製`,value:`copy`},{text:`封存（停用）`,value:`archive`,disabled:!0},{text:`刪除`,value:`delete`}],T=({...e})=>{let t=document.createElement(`div`);t.classList.add(`flex`,`items-center`,`justify-center`,`p-24`);let n=new x(e);return t.appendChild(n.el),t},E=({...e})=>{let t=document.createElement(`div`);return t.classList.add(`flex`,`flex-wrap`,`items-center`,`justify-center`,`gap-16`,`p-24`),[`top`,`bottom`,`left`,`right`].forEach(n=>{let r=new x({...e,placement:n,label:n});t.appendChild(r.el)}),t}})))()}function O(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(n,{isTemplate:!0,title:`How to use Dropdown`}),`
`,(0,A.jsx)(a,{}),`
`,(0,A.jsxs)(t.p,{children:[`適用 : 點擊 trigger 後，在上 / 下 / 左 / 右顯示的浮動小容器（選單、說明、操作面板等）；繼承自 `,(0,A.jsx)(t.code,{children:`BaseComponent`}),`。`]}),`
`,(0,A.jsxs)(t.blockquote,{children:[`
`,(0,A.jsxs)(t.p,{children:[`2.0.0 起，原本作為下拉選單的 Dropdown 已改名為 `,(0,A.jsx)(t.strong,{children:`Select`}),`，下拉選單請改用 `,(0,A.jsx)(t.code,{children:`Select`}),` 元件。`]}),`
`]}),`
`,(0,A.jsx)(i,{}),`
`,(0,A.jsx)(t.h1,{id:`controls`,children:`Controls`}),`
`,(0,A.jsx)(r,{}),`
`,(0,A.jsx)(t.hr,{}),`
`,(0,A.jsx)(t.h1,{id:`usage-api`,children:`Usage API`}),`
`,(0,A.jsx)(t.pre,{children:(0,A.jsx)(t.code,{className:`language-javascript`,children:`// 1) 綁定既有的按鈕
const dropdown = new Dropdown(document.querySelector("#more-btn"), options);

// 2) 不傳 trigger，自動建立 <button>（文字取 options.label）
const dropdown = new Dropdown(options);
container.appendChild(dropdown.el);
`})}),`
`,(0,A.jsxs)(t.ul,{children:[`
`,(0,A.jsxs)(t.li,{children:[`傳入的 trigger 若已在 DOM 中，元件會在原位置建立 `,(0,A.jsx)(t.code,{children:`.dropdown`}),` wrapper 並把 trigger 移入。`]}),`
`,(0,A.jsxs)(t.li,{children:[(0,A.jsx)(t.code,{children:`content`}),` 與 `,(0,A.jsx)(t.code,{children:`items`}),` 可同時使用：content 在上、items 清單在下。`]}),`
`]}),`
`,(0,A.jsxs)(t.blockquote,{children:[`
`,(0,A.jsx)(t.h3,{id:`parameters-參數設定`,children:`parameters 參數設定`}),`
`]}),`
`,(0,A.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,A.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,A.jsx)(`thead`,{children:(0,A.jsxs)(`tr`,{className:`text-center`,children:[(0,A.jsx)(`td`,{children:`option`}),(0,A.jsx)(`td`,{children:`default`}),(0,A.jsx)(`td`,{children:`type`}),(0,A.jsx)(`td`,{children:`descriptions`})]})}),(0,A.jsxs)(`tbody`,{children:[(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`label`}),(0,A.jsx)(`td`,{children:`"選單"`}),(0,A.jsx)(`td`,{children:`string`}),(0,A.jsx)(`td`,{children:`自動建立 trigger 時的按鈕文字`})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`placement`}),(0,A.jsx)(`td`,{children:`"bottom"`}),(0,A.jsx)(`td`,{children:`string`}),(0,A.jsxs)(`td`,{children:[(0,A.jsx)(t.code,{children:`top`}),` | `,(0,A.jsx)(t.code,{children:`bottom`}),` | `,(0,A.jsx)(t.code,{children:`left`}),` | `,(0,A.jsx)(t.code,{children:`right`})]})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`align`}),(0,A.jsx)(`td`,{children:`"start"`}),(0,A.jsx)(`td`,{children:`string`}),(0,A.jsxs)(`td`,{children:[(0,A.jsx)(t.code,{children:`start`}),` | `,(0,A.jsx)(t.code,{children:`center`}),` | `,(0,A.jsx)(t.code,{children:`end`})]})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`offset`}),(0,A.jsx)(`td`,{children:`8`}),(0,A.jsx)(`td`,{children:`number`}),(0,A.jsx)(`td`,{children:`trigger 與容器間距（px）`})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`duration`}),(0,A.jsx)(`td`,{children:`150`}),(0,A.jsx)(`td`,{children:`number`}),(0,A.jsx)(`td`,{children:`開關動畫時間（ms）`})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`content`}),(0,A.jsx)(`td`,{children:`null`}),(0,A.jsx)(`td`,{children:`Node | string`}),(0,A.jsx)(`td`,{children:`自訂內容；string 一律以純文字顯示`})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`items`}),(0,A.jsx)(`td`,{children:`null`}),(0,A.jsx)(`td`,{children:`Array`}),(0,A.jsx)(`td`,{children:(0,A.jsx)(t.code,{children:`[{ text, value, icon, disabled, handler(e, item) }]`})})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`closeOnSelect`}),(0,A.jsx)(`td`,{children:`true`}),(0,A.jsx)(`td`,{children:`boolean`}),(0,A.jsx)(`td`,{children:`點擊選項後自動關閉`})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`closeOnOutside`}),(0,A.jsx)(`td`,{children:`true`}),(0,A.jsx)(`td`,{children:`boolean`}),(0,A.jsx)(`td`,{children:`點擊元件外部時關閉`})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`closeOnEsc`}),(0,A.jsx)(`td`,{children:`true`}),(0,A.jsx)(`td`,{children:`boolean`}),(0,A.jsx)(`td`,{children:`按 Esc 關閉並 focus 回 trigger`})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`theme`}),(0,A.jsx)(`td`,{children:`var(--color-primary-500)`}),(0,A.jsx)(`td`,{children:`string`}),(0,A.jsx)(`td`,{children:`主題色（focus 外框）`})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`onShow / onHide`}),(0,A.jsx)(`td`,{children:`null`}),(0,A.jsx)(`td`,{children:`function`}),(0,A.jsxs)(`td`,{children:[`開啟 / 關閉時呼叫，`,(0,A.jsx)(t.code,{children:`this`}),` 為元件 instance`]})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:`onSelect`}),(0,A.jsx)(`td`,{children:`null`}),(0,A.jsx)(`td`,{children:`function`}),(0,A.jsxs)(`td`,{children:[(0,A.jsx)(t.code,{children:`(item, event)`}),`，點擊選項時呼叫`]})]})]})]})}),`
`,(0,A.jsx)(t.pre,{children:(0,A.jsx)(t.code,{className:`language-javascript`,children:`const dropdown = new Dropdown({
  label: "操作",
  placement: "right",
  align: "center",
  items: [
    { text: "編輯", value: "edit", handler: (e, item) => console.log(item.value) },
    { text: "刪除", value: "delete", icon: "/delete.svg" },
    { text: "封存", value: "archive", disabled: true },
  ],
  onSelect(item) {
    console.log("selected:", item.value);
  },
});
`})}),`
`,(0,A.jsxs)(t.blockquote,{children:[`
`,(0,A.jsx)(t.h3,{id:`安全性xss`,children:`安全性（XSS）`}),`
`]}),`
`,(0,A.jsxs)(t.p,{children:[`元件內部`,(0,A.jsxs)(t.strong,{children:[`不使用 `,(0,A.jsx)(t.code,{children:`innerHTML`})]}),`，所有傳入資料都以安全方式寫入 DOM：`]}),`
`,(0,A.jsxs)(t.ul,{children:[`
`,(0,A.jsxs)(t.li,{children:[(0,A.jsx)(t.code,{children:`content`}),` 為 string 時一律以 `,(0,A.jsx)(t.code,{children:`textContent`}),` 寫入；需要富內容請自行用 DOM API 建立 `,(0,A.jsx)(t.code,{children:`Node`}),` 後傳入。`]}),`
`,(0,A.jsxs)(t.li,{children:[(0,A.jsx)(t.code,{children:`items[].text`}),`、`,(0,A.jsx)(t.code,{children:`label`}),` 一律以純文字顯示。`]}),`
`,(0,A.jsxs)(t.li,{children:[(0,A.jsx)(t.code,{children:`items[].icon`}),` 可傳入 `,(0,A.jsx)(t.code,{children:`HTMLElement`}),`，或圖片網址字串；字串只接受 `,(0,A.jsx)(t.code,{children:`http(s)`}),`、相對路徑與 `,(0,A.jsx)(t.code,{children:`data:image/(png|jpeg|gif|webp)`}),`，其他（如 `,(0,A.jsx)(t.code,{children:`javascript:`}),`、`,(0,A.jsx)(t.code,{children:`data:image/svg+xml`}),`）會被略過。`]}),`
`,(0,A.jsxs)(t.li,{children:[(0,A.jsx)(t.code,{children:`placement`}),`、`,(0,A.jsx)(t.code,{children:`align`}),` 只接受白名單值，否則回到預設值。`]}),`
`]}),`
`,(0,A.jsx)(t.pre,{children:(0,A.jsx)(t.code,{className:`language-javascript`,children:`// ✅ 安全：自行建立節點
const p = document.createElement("p");
p.textContent = userInput;
dropdown.setContent(p);

// ✅ 也安全：string 會以純文字顯示，不會被解析成 HTML
dropdown.setContent(userInput);
`})}),`
`,(0,A.jsxs)(t.blockquote,{children:[`
`,(0,A.jsx)(t.h3,{id:`methods-方法`,children:`methods 方法`}),`
`]}),`
`,(0,A.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,A.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,A.jsx)(`thead`,{children:(0,A.jsxs)(`tr`,{className:`text-center`,children:[(0,A.jsx)(`td`,{children:`methods`}),(0,A.jsx)(`td`,{children:`descriptions`}),(0,A.jsx)(`td`,{children:`inherit`})]})}),(0,A.jsxs)(`tbody`,{children:[(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:(0,A.jsx)(t.code,{children:`.show()`})}),(0,A.jsx)(`td`,{children:`開啟容器`}),(0,A.jsx)(`td`,{})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:(0,A.jsx)(t.code,{children:`.hide()`})}),(0,A.jsx)(`td`,{children:`關閉容器`}),(0,A.jsx)(`td`,{})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:(0,A.jsx)(t.code,{children:`.toggle()`})}),(0,A.jsx)(`td`,{children:`切換開關`}),(0,A.jsx)(`td`,{})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:(0,A.jsx)(t.code,{children:`.setContent(content)`})}),(0,A.jsx)(`td`,{children:`更新自訂內容`}),(0,A.jsx)(`td`,{})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:(0,A.jsx)(t.code,{children:`.setItems(items)`})}),(0,A.jsx)(`td`,{children:`更新選項清單`}),(0,A.jsx)(`td`,{})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{className:`font-bold`,children:(0,A.jsx)(t.code,{children:`.setPlacement(placement, align?)`})}),(0,A.jsx)(`td`,{children:`更新方向與對齊`}),(0,A.jsx)(`td`,{})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{children:(0,A.jsx)(t.code,{children:`.isOpen`})}),(0,A.jsx)(`td`,{children:`目前是否開啟（getter）`}),(0,A.jsx)(`td`,{})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsxs)(`td`,{children:[(0,A.jsx)(t.code,{children:`.panel`}),` / `,(0,A.jsx)(t.code,{children:`.trigger`})]}),(0,A.jsx)(`td`,{children:`回傳容器 / trigger 節點（getter）`}),(0,A.jsx)(`td`,{})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{children:(0,A.jsx)(t.code,{children:`.el`})}),(0,A.jsxs)(`td`,{children:[`回傳 `,(0,A.jsx)(t.code,{children:`.dropdown`}),` wrapper 節點`]}),(0,A.jsx)(`td`,{children:(0,A.jsx)(t.code,{children:`BaseComponent`})})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{children:(0,A.jsx)(t.code,{children:`.setTheme(theme)`})}),(0,A.jsx)(`td`,{children:`更新主題色並重新 render`}),(0,A.jsx)(`td`,{children:(0,A.jsx)(t.code,{children:`BaseComponent`})})]}),(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`td`,{children:(0,A.jsx)(t.code,{children:`.destroy()`})}),(0,A.jsx)(`td`,{children:`移除所有監聽器與 DOM（含 trigger）`}),(0,A.jsx)(`td`,{children:(0,A.jsx)(t.code,{children:`BaseComponent`})})]})]})]})})]})}function k(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,A.jsx)(t,{...e,children:(0,A.jsx)(O,{...e})}):O(e)}var A;function j(){return(j=e((()=>{A=o(),c(),t()})))()}var M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{D(),j(),{fn:M,expect:N}=__STORYBOOK_MODULE_TEST__,P={title:`Components/Dropdown`,tags:[`autodocs`],parameters:{docs:{source:{format:!0,language:`html`},page:k}},render:({...e})=>T({...e}),argTypes:{label:{control:`text`,description:`未傳入 trigger 時，自動建立的按鈕文字（以純文字顯示）`,table:{defaultValue:{summary:`選單`},type:{summary:`string`}}},placement:{control:`select`,options:[`top`,`bottom`,`left`,`right`],description:`容器顯示在 trigger 的哪一側`,table:{defaultValue:{summary:`bottom`},type:{summary:`string`}}},align:{control:`select`,options:[`start`,`center`,`end`],description:`容器在另一軸上的對齊方式`,table:{defaultValue:{summary:`start`},type:{summary:`string`}}},offset:{control:{type:`number`,min:0},description:`trigger 與容器的間距（px）`,table:{defaultValue:{summary:8},type:{summary:`number`}}},duration:{control:{type:`number`,min:0,step:50},description:`開關動畫時間（ms）`,table:{defaultValue:{summary:150},type:{summary:`number`}}},closeOnSelect:{control:`boolean`,description:`點擊選項後是否自動關閉`,table:{defaultValue:{summary:!0},type:{summary:`boolean`}}},content:{control:!1,description:"自訂內容：`Node` 或 `string`（string 一律以純文字顯示）",table:{defaultValue:{summary:`null`},type:{summary:`Node | string`}}},items:{control:`object`,description:"選項清單 `[{ text, value, icon, disabled, handler }]`",table:{defaultValue:{summary:`null`},type:{summary:`array`}}}},args:{label:`選單`,placement:`bottom`,align:`start`,offset:8,duration:150,closeOnSelect:!0,onSelect:M(),onShow:M(),onHide:M()}},F={args:{items:w},play:async({canvasElement:e,args:t,userEvent:n})=>{let r=e.querySelector(`.dropdown-trigger`),i=e.querySelector(`.dropdown-panel`);await n.click(r),await N(i.dataset.state).toBe(`open`),await N(r.getAttribute(`aria-expanded`)).toBe(`true`),await N(t.onShow).toHaveBeenCalled();let a=i.querySelectorAll(`.dropdown-menu-item`);await N(a[2].disabled).toBe(!0),await n.click(a[0]),await N(t.onSelect).toHaveBeenCalledWith(N.objectContaining({value:`edit`}),N.anything()),await N(i.dataset.state).toBe(`closed`),await n.click(r),await n.keyboard(`{Escape}`),await N(i.dataset.state).toBe(`closed`)}},I={args:{items:w},render:({...e})=>E({...e})},L={args:{label:`更多資訊`,items:[{text:`查看詳情`,value:`detail`}]},render:({...e})=>T({...e,content:C()})},R={args:{label:`<b>XSS</b>`,content:`<img src=x onerror="alert(1)">`,items:[{text:`<script>alert(1)<\/script>`,value:`a`},{text:`危險 icon 已略過`,value:`b`,icon:`javascript:alert(1)`}]},play:async({canvasElement:e})=>{let t=e.querySelector(`.dropdown-panel`);await N(e.querySelector(`.dropdown-trigger b`)).toBeNull(),await N(t.querySelector(`img, script`)).toBeNull(),await N(t.querySelector(`.dropdown-content`).textContent).toBe(`<img src=x onerror="alert(1)">`)}},z=[`Default`,`Placements`,`CustomContent`,`XssSafe`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    items: exampleItems
  },
  play: async ({
    canvasElement,
    args,
    userEvent
  }) => {
    const trigger = canvasElement.querySelector(".dropdown-trigger");
    const panel = canvasElement.querySelector(".dropdown-panel");
    await userEvent.click(trigger);
    await expect(panel.dataset.state).toBe("open");
    await expect(trigger.getAttribute("aria-expanded")).toBe("true");
    await expect(args.onShow).toHaveBeenCalled();

    //disabled 選項不觸發、不關閉
    const items = panel.querySelectorAll(".dropdown-menu-item");
    await expect(items[2].disabled).toBe(true);

    //點選項 → onSelect 並關閉
    await userEvent.click(items[0]);
    await expect(args.onSelect).toHaveBeenCalledWith(expect.objectContaining({
      value: "edit"
    }), expect.anything());
    await expect(panel.dataset.state).toBe("closed");

    //Esc 關閉
    await userEvent.click(trigger);
    await userEvent.keyboard("{Escape}");
    await expect(panel.dataset.state).toBe("closed");
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    items: exampleItems
  },
  render: ({
    ...args
  }) => createPlacements({
    ...args
  })
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    label: "更多資訊",
    items: [{
      text: "查看詳情",
      value: "detail"
    }]
  },
  //DOM 節點不適合放在 args（會被 Storybook 序列化/重複使用），於 render 時建立
  render: ({
    ...args
  }) => createDropdown({
    ...args,
    content: createExampleContent()
  })
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    label: "<b>XSS</b>",
    content: '<img src=x onerror="alert(1)">',
    items: [{
      text: "<script>alert(1)<\/script>",
      value: "a"
    }, {
      text: "危險 icon 已略過",
      value: "b",
      icon: "javascript:alert(1)"
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const panel = canvasElement.querySelector(".dropdown-panel");
    //字串皆以純文字呈現，沒有被解析成元素
    await expect(canvasElement.querySelector(".dropdown-trigger b")).toBeNull();
    await expect(panel.querySelector("img, script")).toBeNull();
    await expect(panel.querySelector(".dropdown-content").textContent).toBe('<img src=x onerror="alert(1)">');
  }
}`,...R.parameters?.docs?.source}}}})))()}B();export{L as CustomContent,F as Default,I as Placements,R as XssSafe,z as __namedExportsOrder,P as default};