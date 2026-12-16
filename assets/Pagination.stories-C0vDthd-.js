import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,o as n,r,s as i,u as a}from"./blocks-gwT75y1v.js";import{s as o}from"./chunk-W22LQPXL-BFH_Bymq.js";import{i as s,r as c}from"./react-DITjJg24.js";import"./Select-Cjtf4McN.js";import{n as l,r as u}from"./Pagination-CJLBxKK3.js";var d,f;function p(){return(p=e((()=>{u(),d=e=>Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0)),f=({total:e,pageSize:t,currentPage:n,jump:r,controlPage:i,theme:a,handler:o})=>{let s=document.createElement(`div`);s.className=`mx-auto grid place-items-center gap-2`;let c=document.createElement(`p`);c.className=`text-sm text-gray-500`;let u=new l(d({total:e,pageSize:t,currentPage:n,jump:r,controlPage:i,theme:a,handler:e=>{c.textContent=`handler：page=${e.page}，size=${e.size}`,o?.(e)}}));return c.textContent=`共 ${e??0} 筆資料，${u.total} 頁`,s.append(u.el,c),s}})))()}function m(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,hr:`hr`,p:`p`,pre:`pre`,strong:`strong`,...s(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(n,{isTemplate:!0,title:`How to use Pagination`}),`
`,(0,g.jsx)(a,{}),`
`,(0,g.jsxs)(t.p,{children:[`適用 : 資料分頁切換；繼承自 `,(0,g.jsx)(t.code,{children:`BaseComponent`}),`。`,(0,g.jsx)(t.code,{children:`Table`}),` 元件內部也使用此元件。`]}),`
`,(0,g.jsx)(i,{}),`
`,(0,g.jsx)(t.h1,{id:`controls`,children:`Controls`}),`
`,(0,g.jsx)(r,{}),`
`,(0,g.jsx)(t.hr,{}),`
`,(0,g.jsx)(t.h1,{id:`usage-api`,children:`Usage API`}),`
`,(0,g.jsxs)(t.p,{children:[`使用`,(0,g.jsx)(t.code,{children:`new`}),`關鍵字初始化 `,(0,g.jsx)(t.code,{children:`Pagination`}),`，帶入 `,(0,g.jsx)(t.code,{children:`config`}),` 設定參數，再把 `,(0,g.jsx)(t.code,{children:`.el`}),` 放進畫面。`]}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-javascript`,children:`const pagination = new Pagination({
  total: 500,      // 資料總筆數
  pageSize: 20,
  handler: ({ page, size }) => {
    // 依 page / size 取得並顯示對應資料
  },
});
container.appendChild(pagination.el);
`})}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsx)(t.h3,{id:`parameters-參數設定`,children:`parameters 參數設定`}),`
`]}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,g.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{className:`text-center`,children:[(0,g.jsx)(`td`,{children:`option`}),(0,g.jsx)(`td`,{children:`default`}),(0,g.jsx)(`td`,{children:`type`}),(0,g.jsx)(`td`,{children:`descriptions`})]})}),(0,g.jsxs)(`tbody`,{children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`total`}),(0,g.jsx)(`td`,{children:`0`}),(0,g.jsx)(`td`,{children:`number`}),(0,g.jsxs)(`td`,{children:[(0,g.jsx)(t.strong,{children:`資料總筆數`}),`（不是頁數），總頁數 = `,(0,g.jsx)(t.code,{children:`Math.ceil(total / pageSize)`})]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`pageSize`}),(0,g.jsx)(`td`,{children:`20`}),(0,g.jsx)(`td`,{children:`number`}),(0,g.jsx)(`td`,{children:`每頁顯示筆數`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`currentPage`}),(0,g.jsx)(`td`,{children:`1`}),(0,g.jsx)(`td`,{children:`number`}),(0,g.jsx)(`td`,{children:`初始頁碼`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`jump`}),(0,g.jsx)(`td`,{children:`true`}),(0,g.jsx)(`td`,{children:`boolean`}),(0,g.jsx)(`td`,{children:`是否顯示「前往第 N 頁」下拉選單（總頁數為 0 時不顯示）`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`controlPage`}),(0,g.jsx)(`td`,{children:`false`}),(0,g.jsx)(`td`,{children:`boolean`}),(0,g.jsx)(`td`,{children:`是否顯示「每頁顯示 N 條」下拉選單，選項為 10、20、25、50、100、1000；切換後會回到第 1 頁`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`theme`}),(0,g.jsx)(`td`,{children:`var(--color-primary-500)`}),(0,g.jsx)(`td`,{children:`string`}),(0,g.jsxs)(`td`,{children:[`主題色（寫入 `,(0,g.jsx)(t.code,{children:`--theme`}),`）`]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`handler`}),(0,g.jsx)(`td`,{children:`undefined`}),(0,g.jsx)(`td`,{children:`function`}),(0,g.jsxs)(`td`,{children:[(0,g.jsx)(t.code,{children:`({ page, size }) => void`}),`，點擊頁碼、上一頁/下一頁、跳頁或改變每頁筆數時呼叫`]})]})]})]})}),`
`,(0,g.jsxs)(`div`,{className:`sb-unstyled note-msg`,children:[(0,g.jsx)(`span`,{children:`頁碼顯示規則`}),(0,g.jsxs)(`p`,{children:[`固定顯示第一頁、最後一頁、目前頁及其前後各一頁，其餘以 `,(0,g.jsx)(t.code,{children:`...`}),` 省略；目前在第一頁/最後一頁時，`,(0,g.jsx)(t.code,{children:`<<`}),` / `,(0,g.jsx)(t.code,{children:`>>`}),` 會停用。`]})]}),`
`,(0,g.jsx)(`br`,{}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsx)(t.h3,{id:`properties-內部屬性`,children:`properties 內部屬性`}),`
`,(0,g.jsx)(`span`,{className:`sb-unstyled data-type readonly`,children:`Read-only`}),`
`,(0,g.jsx)(`span`,{className:`sb-unstyled`,children:`可以操作的屬性皆須使用methods來更改`}),`
`]}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,g.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{className:`text-center`,children:[(0,g.jsx)(`td`,{children:`property`}),(0,g.jsx)(`td`,{children:`default`}),(0,g.jsx)(`td`,{children:`type`}),(0,g.jsx)(`td`,{children:`descriptions`})]})}),(0,g.jsxs)(`tbody`,{children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`UItype`}),(0,g.jsx)(`td`,{children:`"Pagination"`}),(0,g.jsx)(`td`,{children:`string`}),(0,g.jsx)(`td`,{children:`元件名稱`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`config`}),(0,g.jsx)(`td`,{children:`-`}),(0,g.jsx)(`td`,{children:`object`}),(0,g.jsxs)(`td`,{children:[`getter：合併預設值後的設定（內部為 `,(0,g.jsx)(t.code,{children:`_config`}),`）`]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`currentPage`}),(0,g.jsx)(`td`,{children:`1`}),(0,g.jsx)(`td`,{children:`number`}),(0,g.jsx)(`td`,{children:`目前頁碼`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`total`}),(0,g.jsx)(`td`,{children:`-`}),(0,g.jsx)(`td`,{children:`number`}),(0,g.jsxs)(`td`,{children:[(0,g.jsx)(t.strong,{children:`總頁數`}),`（由 `,(0,g.jsx)(t.code,{children:`config.total / config.pageSize`}),` 計算；注意與 `,(0,g.jsx)(t.code,{children:`config.total`}),` 意義不同）`]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`pages`}),(0,g.jsx)(`td`,{children:`-`}),(0,g.jsx)(`td`,{children:`array`}),(0,g.jsxs)(`td`,{children:[`目前要渲染的頁碼項目 `,(0,g.jsx)(t.code,{children:`{ type, page, current }`})]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`handler`}),(0,g.jsx)(`td`,{children:`-`}),(0,g.jsx)(`td`,{children:`function`}),(0,g.jsx)(`td`,{children:(0,g.jsx)(t.code,{children:`config.handler`})})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`el`}),(0,g.jsx)(`td`,{children:(0,g.jsx)(t.code,{children:`<div class="pagination">`})}),(0,g.jsx)(`td`,{children:`HTMLElement`}),(0,g.jsxs)(`td`,{children:[`元件根節點（getter，繼承自 `,(0,g.jsx)(t.code,{children:`BaseComponent`}),`）`]})]})]})]})}),`
`,(0,g.jsx)(`br`,{}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsx)(t.h3,{id:`methods-方法`,children:`methods 方法`}),`
`]}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,g.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{className:`text-center`,children:[(0,g.jsx)(`td`,{children:`methods`}),(0,g.jsx)(`td`,{children:`descriptions`})]})}),(0,g.jsxs)(`tbody`,{children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:(0,g.jsx)(t.code,{children:`.renderPage(total)`})}),(0,g.jsxs)(`td`,{children:[`傳入新的`,(0,g.jsx)(t.strong,{children:`資料總筆數`}),`，重新計算總頁數並重新渲染（目前頁碼不變）`]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:(0,g.jsx)(t.code,{children:`.goPage(page)`})}),(0,g.jsxs)(`td`,{children:[`前往指定頁並重新渲染；超出範圍時不動作。不會呼叫 `,(0,g.jsx)(t.code,{children:`handler`})]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:(0,g.jsx)(t.code,{children:`.setCurrentPage(page)`})}),(0,g.jsxs)(`td`,{children:[`只更新目前頁碼與頁碼項目，`,(0,g.jsx)(t.strong,{children:`不會重新渲染`})]})]})]})]})}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-javascript`,children:`// 資料重新查詢後，更新筆數
pagination.renderPage(newData.length);

// 程式控制換頁（不會觸發 handler）
pagination.goPage(3);
`})})]})}function h(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;function _(){return(_=e((()=>{g=o(),c(),t()})))()}var v,y,b,x,S,C,w;function T(){return(T=e((()=>{p(),_(),{fn:v,expect:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/Pagination`,tags:[`autodocs`],parameters:{docs:{source:{format:!0,language:`html`},page:h}},render:({...e})=>f({...e}),argTypes:{total:{control:{type:`number`,min:0},description:"資料總筆數（不是頁數）；總頁數 = `Math.ceil(total / pageSize)`",table:{category:`configurations`,defaultValue:{summary:`0`},type:{summary:`number`}}},pageSize:{control:`select`,options:[10,20,25,50,100,1e3],description:`每頁顯示筆數`,table:{category:`configurations`,defaultValue:{summary:`20`},type:{summary:`number`}}},currentPage:{control:{type:`number`,min:1},description:`初始頁碼`,table:{category:`configurations`,defaultValue:{summary:`1`},type:{summary:`number`}}},jump:{control:`boolean`,description:`是否顯示「前往第 N 頁」下拉選單（總頁數為 0 時不顯示）`,table:{category:`configurations`,defaultValue:{summary:`true`},type:{summary:`boolean`}}},controlPage:{control:`boolean`,description:`是否顯示「每頁顯示 N 條」下拉選單（選項：10、20、25、50、100、1000）`,table:{category:`configurations`,defaultValue:{summary:`false`},type:{summary:`boolean`}}},theme:{control:`color`,description:`主題色（頁碼 hover 與目前頁的顏色）`,table:{category:`configurations`,defaultValue:{summary:`var(--color-primary-500)`},type:{summary:`string`}}},handler:{control:!1,description:"換頁或改變每頁筆數時呼叫 `({ page, size }) => void`",table:{category:`configurations`,defaultValue:{summary:`undefined`},type:{summary:`function`}}}},args:{total:500,pageSize:20,currentPage:1,jump:!0,controlPage:!1,theme:`var(--color-primary-500)`,handler:v()}},x={play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`2`})),await y(e.handler).toHaveBeenLastCalledWith({page:2,size:e.pageSize}),await n.click(t.getByRole(`button`,{name:`1`})),await y(e.handler).toHaveBeenLastCalledWith({page:1,size:e.pageSize})}},S={args:{controlPage:!0}},C={args:{total:1e3,pageSize:10,currentPage:50}},w=[`Default`,`WithPageControl`,`MiddlePage`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "2"
    }));
    await expect(args.handler).toHaveBeenLastCalledWith({
      page: 2,
      size: args.pageSize
    });
    //切回初始頁，讓畫面與 controls 的 currentPage 一致
    await userEvent.click(canvas.getByRole("button", {
      name: "1"
    }));
    await expect(args.handler).toHaveBeenLastCalledWith({
      page: 1,
      size: args.pageSize
    });
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    controlPage: true
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    total: 1000,
    pageSize: 10,
    currentPage: 50
  }
}`,...C.parameters?.docs?.source}}}})))()}T();export{x as Default,C as MiddlePage,S as WithPageControl,w as __namedExportsOrder,b as default};