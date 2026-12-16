import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,o as n,s as r,u as i}from"./blocks-gwT75y1v.js";import{s as a}from"./chunk-W22LQPXL-BFH_Bymq.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,o as l,r as u,t as d}from"./BaseCompo-Dty9CpKh.js";var f,p,m,h;function g(){return(g=e((()=>{l(),c(),f={orientation:`vertical`,placement:`top`,animation:``,in:``,out:``,varient:``,theme:`var(--color-theme-primary)`,items:[],size:`md`},p=class extends d{constructor(e){let t=u.create(`div`);super(t),this.UItype=`NavBar`,this._config=Object.assign({},f,e),this.navitems=this._sortItems(this._config.items)}_sortItems(e){return e.map(e=>new h(e)).sort((e,t)=>e.sort-t.sort)}_init(){this.el.append(...this.navitems)}},m={title:``,size:`md`,sort:1,handler:void 0,content:null},h=class extends d{constructor(e){let t=u.create(`li`);super(t),this._config=Object.assign({},m,e),this.size=this._config.size,this.sort=this._config.sort,this._init()}_init(){this.el.append(this._config.content)}_render(){}_setContent(){}}})))()}var _;function v(){return(v=e((()=>{g(),_=()=>{let e=document.createElement(`div`);e.className=`mx-auto grid place-items-center gap-2`;let t=document.createElement(`p`);t.className=`text-sm text-gray-500`,t.textContent=`🚧 NavBar 元件開發中，目前不會渲染任何內容。`;let n=new p({});return e.append(t,n.el),e}})))()}function y(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(n,{isTemplate:!0,title:`How to use NavBar`}),`
`,(0,x.jsx)(i,{}),`
`,(0,x.jsx)(`div`,{className:`sb-unstyled alert-msg`,children:(0,x.jsxs)(t.p,{children:[`🚧 `,(0,x.jsx)(t.strong,{children:`開發中（WIP）`}),`：NavBar 尚未完成，目前不會渲染任何內容，也尚未從套件 export。此頁僅記錄目前程式碼中的設定結構，API 可能變動。`]})}),`
`,(0,x.jsx)(r,{}),`
`,(0,x.jsx)(t.hr,{}),`
`,(0,x.jsx)(t.h1,{id:`目前狀態`,children:`目前狀態`}),`
`,(0,x.jsxs)(t.ul,{children:[`
`,(0,x.jsxs)(t.li,{children:[(0,x.jsx)(t.code,{children:`NavBar`}),` 建構時只會建立 `,(0,x.jsx)(t.code,{children:`<div>`}),` 根節點與 `,(0,x.jsx)(t.code,{children:`NavItem`}),` 實例，`,(0,x.jsx)(t.code,{children:`_init()`}),` 尚未被呼叫，因此不會加入任何子元素。`]}),`
`,(0,x.jsxs)(t.li,{children:[(0,x.jsx)(t.code,{children:`NavItem`}),` 以 `,(0,x.jsx)(t.code,{children:`<li>`}),` 為根節點，`,(0,x.jsx)(t.code,{children:`content`}),` 目前直接 append 到 `,(0,x.jsx)(t.code,{children:`<li>`}),` 內。`]}),`
`,(0,x.jsx)(t.li,{children:`下列設定已定義於程式碼中，但尚未實作對應的行為或樣式。`}),`
`]}),`
`,(0,x.jsx)(t.pre,{children:(0,x.jsx)(t.code,{className:`language-javascript`,children:`new NavBar(config);
`})}),`
`,(0,x.jsxs)(t.blockquote,{children:[`
`,(0,x.jsx)(t.h3,{id:`navbar-config預設值`,children:`NavBar config（預設值）`}),`
`]}),`
`,(0,x.jsx)(t.pre,{children:(0,x.jsx)(t.code,{className:`language-javascript`,children:`const config = {
  orientation: "vertical",            // horizontal | vertical
  placement: "top",                   // start | end | top | bottom
  animation: "",
  in: "",
  out: "",
  varient: "",
  theme: "var(--color-theme-primary)",
  items: [],                          // NavItem 設定陣列
  size: "md",                         // container 尺寸
};
`})}),`
`,(0,x.jsxs)(t.blockquote,{children:[`
`,(0,x.jsxs)(t.h3,{id:`navitem-configitems-的每一項預設值`,children:[`NavItem config（`,(0,x.jsx)(t.code,{children:`items`}),` 的每一項，預設值）`]}),`
`]}),`
`,(0,x.jsx)(t.pre,{children:(0,x.jsx)(t.code,{className:`language-javascript`,children:`const item = {
  title: "",
  size: "md",        // xs | sm | md | lg | xl
  sort: 1,           // NavBar 會依此由小到大排序
  handler: undefined,
  content: null,     // HTMLElement | string
};
`})})]})}function b(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,x.jsx)(t,{...e,children:(0,x.jsx)(y,{...e})}):y(e)}var x;function S(){return(S=e((()=>{x=a(),s(),t()})))()}var C,w,T;function E(){return(E=e((()=>{v(),S(),C={title:`Components/NavBar`,tags:[`autodocs`,`wip`],parameters:{docs:{page:b},controls:{disable:!0}},render:()=>_()},w={},T=[`NavBar`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}}})))()}E();export{w as NavBar,T as __namedExportsOrder,C as default};