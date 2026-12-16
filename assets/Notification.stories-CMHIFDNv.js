import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,o as n,r,s as i,u as a}from"./blocks-gwT75y1v.js";import{s as o}from"./chunk-W22LQPXL-BFH_Bymq.js";import{i as s,r as c}from"./react-DITjJg24.js";import"./iframe-CE6T1G8H.js";import{n as l,t as u}from"./Notification-Zk4AK2Ii.js";var d,f;function p(){return(p=e((()=>{l(),d=e=>Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0)),f=({type:e,area:t,theme:n,maxWidth:r,msgContent:i,icon:a,customContent:o,msgTitle:s,classes:c,placement:l,confirm:f,cancel:p,btnList:m,handler:h,backdrop:g,backdropClasses:_,closable:v,triggerType:y,offset:b,countdown:x,style:S})=>{let C=document.createElement(`div`);C.className=`mx-auto grid place-items-center`;let w=document.createElement(`button`);w.className=`btn btn-primary`,w.textContent=`Show Notification`,C.appendChild(w);let T={type:e,theme:n,maxWidth:r,icon:a,area:t,msgContent:i,customContent:o,msgTitle:s,classes:c,placement:l,confirm:f,cancel:p,handler:h,btnList:m};switch(e){case`modal`:Object.assign(T,{backdrop:g,backdropClasses:_,closable:v});break;case`toast`:T.style=S;break;case`popover`:Object.assign(T,{triggerType:y,offset:b});break;case`msg`:T.countdown=x}if(T=d(T),e===`popover`)return u.popover(w,T),C;let E=!0;return w.addEventListener(`click`,()=>{let t=E?T:{...T,handler:void 0};switch(E=!1,e){case`modal`:u.modal(t,w);break;case`toast`:u.toast(w,t);break;case`msg`:u.msg(w,t)}}),C}})))()}function m(e){let t={a:`a`,blockquote:`blockquote`,br:`br`,code:`code`,h1:`h1`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(n,{isTemplate:!0,title:`How to use Notification`}),`
`,(0,g.jsx)(a,{}),`
`,(0,g.jsx)(t.p,{children:`適用 : 基本跳出視窗及通知，分為四種類型(toast、modal、popover及msg)。`}),`
`,(0,g.jsxs)(`div`,{className:`sb-unstyled alert-msg`,children:[`此元件不再掛到 `,(0,g.jsx)(t.code,{children:`window.Notification`}),`（會覆蓋瀏覽器原生 Web Notification API），請以 `,(0,g.jsx)(t.code,{children:`import { Notification } from "@nstx/uicompos"`}),` 取用。`]}),`
`,(0,g.jsx)(i,{}),`
`,(0,g.jsx)(t.h1,{id:`controls`,children:`Controls`}),`
`,(0,g.jsxs)(t.p,{children:[`由於 Notification 元件的使用方式較特殊，是以呼叫的方法來決定類型，提供操作的`,(0,g.jsx)(t.code,{children:`type`}),`請視為實際使用場景要呼叫的方法；而 Method's parameter 則是呼叫時可以控制的設定，其餘內部屬性請參考 `,(0,g.jsx)(t.strong,{children:`properties 內部屬性`}),`區塊。`]}),`
`,(0,g.jsx)(r,{}),`
`,(0,g.jsx)(t.hr,{}),`
`,(0,g.jsx)(t.h1,{id:`usage-api`,children:`Usage API`}),`
`,(0,g.jsxs)(t.p,{children:[`Notification 元件和其他元件不同，不需要`,(0,g.jsx)(t.code,{children:`new`}),`初始化，用法為直接呼叫對應類型的靜態方法，並帶入參數 `,(0,g.jsx)(t.code,{children:`trigger`}),`及`,(0,g.jsx)(t.code,{children:`options`}),`即可。每呼叫一次就會建立並顯示一個新的通知（popover 除外，見下方說明）。`]}),`
`,(0,g.jsxs)(`div`,{className:`sb-unstyled alert-msg`,children:[`注意：`,(0,g.jsx)(t.code,{children:`modal()`}),` 的參數順序與其他三個方法相反，為 `,(0,g.jsx)(t.code,{children:`(options, trigger)`}),`，且 `,(0,g.jsx)(t.code,{children:`trigger`}),` 可省略。`]}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-javascript`,children:`  Notification.toast(trigger, options);\r
  Notification.modal(options, trigger);   // trigger 可省略\r
  Notification.popover(trigger, options);\r
  Notification.msg(trigger, options);
`})}),`
`,(0,g.jsx)(`p`,{className:`sb-unstyled font-bold text-yellow-500`,children:`Quick reference`}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,g.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{className:`text-center`,children:[(0,g.jsx)(`td`,{children:`methods`}),(0,g.jsx)(`td`,{children:`descriptions`})]})}),(0,g.jsxs)(`tbody`,{children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{children:(0,g.jsx)(t.code,{children:`.toast(trigger, options)`})}),(0,g.jsxs)(`td`,{children:[`在 trigger 對應的 toast 容器加入一則訊息（同一個 trigger 共用容器）；回傳 `,(0,g.jsx)(t.code,{children:`undefined`})]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{children:(0,g.jsx)(t.code,{children:`.modal(options, trigger = null)`})}),(0,g.jsx)(`td`,{children:`建立並立即顯示 modal；回傳 ModalMsg instance`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{children:(0,g.jsx)(t.code,{children:`.popover(trigger, options)`})}),(0,g.jsx)(`td`,{children:`在 trigger 上建立 popover（由 flowbite 監聽 trigger 開關，只需呼叫一次）；回傳 PopoverMsg instance`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{children:(0,g.jsx)(t.code,{children:`.msg(trigger, options)`})}),(0,g.jsxs)(`td`,{children:[`建立並顯示 msg，`,(0,g.jsx)(t.code,{children:`countdown`}),` 毫秒後淡出移除；回傳 DefaultMsg instance`]})]})]})]})}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[`
`,(0,g.jsx)(`span`,{className:`sb-unstyled font-black`,children:`通知視窗類型說明，分為四種表現: `}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.a,{href:`#ToastMsg`,children:(0,g.jsx)(t.strong,{children:`toast`})}),(0,g.jsx)(t.br,{}),`
`,`讓使用者知道/提醒目前操作或是狀態，一般表現為在視窗某位置(通常為四個角落)跳出，並持續一段時間後消失。`,`
`,(0,g.jsxs)(`div`,{className:`sb-unstyled note-msg my-3`,children:[(0,g.jsx)(`span`,{children:`toast類型特色`}),(0,g.jsx)(`p`,{children:`toast應該要由一個主容器包覆所有toast-item，且item要依照順序堆疊出現(FIFO)`})]}),`
`,(0,g.jsx)(`br`,{}),`
`]}),`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.a,{href:`#ModalMsg`,children:(0,g.jsx)(t.strong,{children:`modal`})}),(0,g.jsx)(t.br,{}),`
`,`適合需要中斷使用者操作的情況，用於提供關鍵資訊或要求做出決定。對話框在出現時會禁用其他功能，並一直保留在屏幕上，直到確認、關閉或採取所需的操作(背景遮罩為不可關閉的設定、且一定要做決定，所以沒有右上的關閉功能)。`,`
`,(0,g.jsx)(`br`,{}),`
`]}),`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.a,{href:`#PopoverMsg`,children:(0,g.jsx)(t.strong,{children:`popover`})}),(0,g.jsx)(t.br,{}),`
`,`視覺呈現類似tooltip，不同的是可以控制觸發行為。`]}),`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.a,{href:`#DefaultMsg`,children:(0,g.jsx)(t.strong,{children:`msg`})}),(0,g.jsx)(t.br,{}),`
`,`簡單提示訊息，會在指定時間(預設1秒)後自動消失。`]}),`
`]}),`
`,(0,g.jsx)(`br`,{}),`
`]}),`
`]}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsx)(t.h3,{id:`parameters-參數設定`,children:`parameters 參數設定`}),`
`]}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[`
`,(0,g.jsx)(`span`,{className:`sb-unstyled font-black`,children:`trigger`}),`
`,(0,g.jsx)(`span`,{className:`sb-unstyled data-type element`,children:`HTMLElement`}),`
`,(0,g.jsx)(t.p,{children:`觸發元素。用途依類型不同：`}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.strong,{children:`toast`}),`：作為 toast 容器的識別（同一個 trigger 的訊息會堆疊在同一個容器）`]}),`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.strong,{children:`popover`}),`：popover 的定位基準與開關觸發元素`]}),`
`,(0,g.jsxs)(t.li,{children:[`所有類型：若 `,(0,g.jsx)(t.code,{children:`options.handler`}),` 有值，會以 click 事件綁定到 trigger 上（每呼叫一次就綁定一次）`,`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-html`,children:`<button type="button" class="btn btn-primary">Show Notification</button>
`})}),`
`]}),`
`]}),`
`,(0,g.jsx)(`br`,{}),`
`]}),`
`,(0,g.jsxs)(t.li,{children:[`
`,(0,g.jsxs)(t.p,{children:[(0,g.jsx)(`span`,{className:`sb-unstyled font-black`,children:`options`}),`\r
`,(0,g.jsx)(`span`,{className:`sb-unstyled data-type`,children:`object`}),(0,g.jsx)(t.br,{}),`
`,`各屬性的型別及說明可參考上方`,(0,g.jsx)(t.strong,{children:`Controls區塊`}),`，各類別的私有屬性則可以參考`,(0,g.jsx)(t.strong,{children:`子類別`}),`區塊的各個說明，此處列出共同設定的屬性與預設值。`]}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-javascript`,children:`  const options = {\r
    type: "modal",                     //只影響是否顯示確認/取消按鈕：type 為 "toast" 時不顯示\r
    theme: "light",                    //主題色 light | dark\r
    maxWidth: null,                    //最大寬度\r
    area: ["auto", "auto"],            //尺寸 [寬, 高]\r
    icon: undefined,                   //icon圖標(notify-icons/<icon>.svg)，toast 也會依此配色\r
    msgContent: null,                  //主要文字內容(純文字)\r
    customContent: null,               //自定義內容：HTMLElement 或 HTML 字串(innerHTML)\r
    msgTitle: "通知",                   //title文字；傳入 "" 或 "false" 則不顯示標題\r
    classes: [],                       //自定義class\r
    placement: "center",               //位置(modal、msg 適用)\r
    confirm: ["確認", null],            //確認按鈕：文字或 [文字, callback]\r
    cancel: ["取消", null],             //取消按鈕：文字或 [文字, callback]\r
    btnList: [],                       //其他按鈕 [{ text, classes, icon, handler }]\r
    handler: null,                     //綁定在 trigger 上的 click 事件\r
  };
`})}),`
`,(0,g.jsxs)(`div`,{className:`sb-unstyled alert-msg`,children:[`使用 `,(0,g.jsx)(t.code,{children:`toast()`}),` 時，若沒有在 options 帶入 `,(0,g.jsx)(t.code,{children:`type: "toast"`}),`，toast 內也會出現確認/取消按鈕。`]}),`
`,(0,g.jsxs)(`div`,{className:`sb-unstyled alert-msg`,children:[(0,g.jsx)(t.code,{children:`customContent`}),` 為字串時以 innerHTML 寫入，請勿直接放入未經處理的使用者輸入。`]}),`
`,(0,g.jsx)(`br`,{}),`
`]}),`
`]}),`
`,(0,g.jsx)(t.hr,{}),`
`,(0,g.jsx)(t.h1,{id:`basemsg-類別`,children:`BaseMsg 類別`}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled alert-msg`,children:`只負責建構UI資料基礎，相關對應行為由子類別內部負責。`}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[`
`,(0,g.jsx)(t.p,{children:(0,g.jsx)(t.strong,{children:`properties 屬性`})}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,g.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{className:`text-center`,children:[(0,g.jsx)(`td`,{children:`property`}),(0,g.jsx)(`td`,{children:`default`}),(0,g.jsx)(`td`,{children:`type`}),(0,g.jsx)(`td`,{children:`descriptions`}),(0,g.jsx)(`td`,{children:`inherits`})]})}),(0,g.jsxs)(`tbody`,{children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`UIType`}),(0,g.jsx)(`td`,{children:`BaseMsg`}),(0,g.jsx)(`td`,{children:`string`}),(0,g.jsxs)(`td`,{children:[`元件名稱（注意此元件使用大寫 T 的 `,(0,g.jsx)(t.code,{children:`UIType`}),`）`]}),(0,g.jsx)(`td`,{})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`_theme`}),(0,g.jsx)(`td`,{children:`light`}),(0,g.jsx)(`td`,{children:`string`}),(0,g.jsx)(`td`,{children:`主題設定，分為light/dark兩色系`}),(0,g.jsx)(`td`,{children:(0,g.jsx)(t.code,{children:`BaseComponent`})})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`options`}),(0,g.jsx)(`td`,{children:`-`}),(0,g.jsx)(`td`,{children:`object`}),(0,g.jsxs)(`td`,{children:[`相關設定內容，由Notification的`,(0,g.jsx)(t.code,{children:`options`}),`參數傳入`]})]})]})]})}),`
`]}),`
`]}),`
`,(0,g.jsx)(`br`,{}),`
`,(0,g.jsx)(t.hr,{}),`
`,(0,g.jsx)(t.h1,{id:`子類別`,children:`子類別`}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled alert-msg`,children:`不會直接操作，僅列出參考用`}),`
`,(0,g.jsx)(`br`,{}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsxs)(t.p,{children:[(0,g.jsx)(`span`,{id:`ToastMsg`,children:`ToastMsg 類別`}),(0,g.jsx)(t.br,{}),`
`,(0,g.jsxs)(`span`,{children:[`作為容器並負責管理`,(0,g.jsx)(t.code,{children:`ToastItem`})]})]}),`
`]}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[`
`,(0,g.jsx)(t.p,{children:(0,g.jsx)(t.strong,{children:`properties 屬性`})}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,g.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{className:`text-center`,children:[(0,g.jsx)(`td`,{children:`property`}),(0,g.jsx)(`td`,{children:`default`}),(0,g.jsx)(`td`,{children:`type`}),(0,g.jsx)(`td`,{children:`descriptions`})]})}),(0,g.jsxs)(`tbody`,{children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`trigger`}),(0,g.jsx)(`td`,{children:`-`}),(0,g.jsx)(`td`,{children:`HTMLElement`}),(0,g.jsx)(`td`,{children:`觸發元素`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`toastContainer`}),(0,g.jsx)(`td`,{children:(0,g.jsx)(t.code,{children:`<div></div>`})}),(0,g.jsx)(`td`,{children:`HTMLElement`}),(0,g.jsx)(`td`,{children:`容器元素節點`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`options`}),(0,g.jsx)(`td`,{children:`-`}),(0,g.jsx)(`td`,{children:`object`}),(0,g.jsxs)(`td`,{children:[`設定值，由參數`,(0,g.jsx)(t.code,{children:`options`}),`傳入，並往下傳遞至`,(0,g.jsx)(t.code,{children:`ToastItem`})]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`toastItems`}),(0,g.jsx)(`td`,{children:`[]`}),(0,g.jsx)(`td`,{children:`array`}),(0,g.jsx)(`td`,{children:(0,g.jsx)(t.p,{children:`儲存所有子訊息(ToastItem)`})})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`id`}),(0,g.jsx)(`td`,{children:`-`}),(0,g.jsx)(`td`,{children:`string`}),(0,g.jsx)(`td`,{children:(0,g.jsx)(t.p,{children:`容器id，會用來儲存同一批子訊息`})})]})]})]})}),`
`]}),`
`]}),`
`,(0,g.jsx)(`br`,{}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.strong,{children:`options 參數可設定的私有屬性`}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.code,{children:`style`}),` toast樣式，可分為 bordered | accent | default，預設 accent`]}),`
`,(0,g.jsx)(t.li,{children:`每則 toast 約 5 秒後淡出、再 2 秒後移除；右上角有關閉按鈕`}),`
`]}),`
`]}),`
`]}),`
`,(0,g.jsx)(`br`,{}),`
`,(0,g.jsx)(t.hr,{}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsx)(`h3`,{id:`ToastItem`,children:`ToastItem 類別`}),`
`]}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[`
`,(0,g.jsx)(t.p,{children:(0,g.jsx)(t.strong,{children:`properties 屬性`})}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,g.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{className:`text-center`,children:[(0,g.jsx)(`td`,{children:`property`}),(0,g.jsx)(`td`,{children:`default`}),(0,g.jsx)(`td`,{children:`type`}),(0,g.jsx)(`td`,{children:`descriptions`})]})}),(0,g.jsxs)(`tbody`,{children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`UIType`}),(0,g.jsx)(`td`,{children:`ToastItem`}),(0,g.jsx)(`td`,{children:`string`}),(0,g.jsx)(`td`,{children:`元件名稱`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`style`}),(0,g.jsx)(`td`,{children:`accent`}),(0,g.jsx)(`td`,{children:`string`}),(0,g.jsx)(`td`,{children:`toast版型，可以選擇bordered|accent|default`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`dismiss`}),(0,g.jsxs)(`td`,{children:[(0,g.jsx)(t.code,{children:`Dismiss`}),` object`]}),(0,g.jsx)(`td`,{children:`object`}),(0,g.jsx)(`td`,{children:(0,g.jsxs)(`span`,{className:`sb-unstyled data-type inherits`,children:[`related to flowbite `,(0,g.jsx)(`a`,{href:`https://flowbite.com/docs/components/toast/`,className:`linkout`,children:`Dismiss`})]})})]})]})]})}),`
`]}),`
`]}),`
`,(0,g.jsx)(`br`,{}),`
`,(0,g.jsx)(t.hr,{}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsx)(`h3`,{id:`ModalMsg`,children:`ModalMsg 類別`}),`
`]}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[`
`,(0,g.jsx)(t.p,{children:(0,g.jsx)(t.strong,{children:`properties 屬性`})}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,g.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{className:`text-center`,children:[(0,g.jsx)(`td`,{children:`property`}),(0,g.jsx)(`td`,{children:`default`}),(0,g.jsx)(`td`,{children:`type`}),(0,g.jsx)(`td`,{children:`descriptions`})]})}),(0,g.jsxs)(`tbody`,{children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`UIType`}),(0,g.jsx)(`td`,{children:`ModalMsg`}),(0,g.jsx)(`td`,{children:`string`}),(0,g.jsx)(`td`,{children:`元件名稱`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`modal`}),(0,g.jsxs)(`td`,{children:[`flowbite `,(0,g.jsx)(t.code,{children:`Modal`}),`物件`]}),(0,g.jsx)(`td`,{children:`object`}),(0,g.jsx)(`td`,{children:(0,g.jsxs)(`span`,{className:`sb-unstyled data-type inherits`,children:[`related to flowbite `,(0,g.jsx)(`a`,{href:`https://flowbite.com/docs/components/modal/`,className:`linkout`,children:`Modal`})]})})]})]})]})}),`
`]}),`
`]}),`
`,(0,g.jsx)(`br`,{}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.strong,{children:`options 參數可設定的私有屬性`}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.code,{children:`backdrop`}),` 遮罩類型，可分為static|dynamic（預設 static），dynamic 可點擊背景關閉`]}),`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.code,{children:`backdropClasses`}),` 遮罩的額外 classes（預設無，會接在 `,(0,g.jsx)(t.code,{children:`backdrop`}),` class 之後）`]}),`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.code,{children:`closable`}),` 是否可以點擊鍵盤`,(0,g.jsx)(t.code,{children:`esc`}),`鍵關閉modal（預設 false）`]}),`
`,(0,g.jsx)(t.li,{children:`建立後立即顯示；按下確認或取消按鈕會關閉 modal，並在 3 秒後移除元素`}),`
`]}),`
`]}),`
`]}),`
`,(0,g.jsx)(t.hr,{}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsx)(`h3`,{id:`PopoverMsg`,children:`PopoverMsg 類別`}),`
`]}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[`
`,(0,g.jsx)(t.p,{children:(0,g.jsx)(t.strong,{children:`properties 屬性`})}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,g.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{className:`text-center`,children:[(0,g.jsx)(`td`,{children:`property`}),(0,g.jsx)(`td`,{children:`default`}),(0,g.jsx)(`td`,{children:`type`}),(0,g.jsx)(`td`,{children:`descriptions`})]})}),(0,g.jsxs)(`tbody`,{children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`UIType`}),(0,g.jsx)(`td`,{children:`PopoverMsg`}),(0,g.jsx)(`td`,{children:`string`}),(0,g.jsx)(`td`,{children:`元件名稱`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`popover`}),(0,g.jsxs)(`td`,{children:[`flowbite `,(0,g.jsx)(t.code,{children:`Popover`}),`物件`]}),(0,g.jsx)(`td`,{children:`object`}),(0,g.jsx)(`td`,{children:(0,g.jsxs)(`span`,{className:`sb-unstyled data-type inherits`,children:[`related to flowbite `,(0,g.jsx)(`a`,{href:`https://flowbite.com/docs/components/popover/`,className:`linkout`,children:`Popover`})]})})]})]})]})}),`
`]}),`
`]}),`
`,(0,g.jsx)(`br`,{}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.strong,{children:`options 參數可設定的私有屬性`}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.code,{children:`triggerType`}),` 觸發動作類型，可以選擇hover|click|none（預設 click）`]}),`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.code,{children:`offset`}),` 距離triggerElem的距離（預設 10）`]}),`
`,(0,g.jsxs)(t.li,{children:[`位置由 flowbite 依 trigger 決定，`,(0,g.jsx)(t.code,{children:`placement`}),` 不適用`]}),`
`,(0,g.jsxs)(t.li,{children:[`由 flowbite 監聽 trigger 開關，同一個 trigger 只需呼叫一次 `,(0,g.jsx)(t.code,{children:`popover()`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,g.jsx)(t.hr,{}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsx)(`h3`,{id:`DefaultMsg`,children:`DefaultMsg 類別`}),`
`]}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[`
`,(0,g.jsx)(t.p,{children:(0,g.jsx)(t.strong,{children:`properties 屬性`})}),`
`,(0,g.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,g.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{className:`text-center`,children:[(0,g.jsx)(`td`,{children:`property`}),(0,g.jsx)(`td`,{children:`default`}),(0,g.jsx)(`td`,{children:`type`}),(0,g.jsx)(`td`,{children:`descriptions`})]})}),(0,g.jsx)(`tbody`,{children:(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-bold`,children:`UIType`}),(0,g.jsx)(`td`,{children:`DefaultMsg`}),(0,g.jsx)(`td`,{children:`string`}),(0,g.jsx)(`td`,{children:`元件名稱`})]})})]})}),`
`]}),`
`,(0,g.jsxs)(t.li,{children:[`
`,(0,g.jsx)(t.p,{children:(0,g.jsx)(t.strong,{children:`options 參數可設定的私有屬性`})}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.code,{children:`countdown`}),` 倒數消失毫秒數(ms)，預設 1000；倒數結束後淡出，1 秒後移除元素`]}),`
`]}),`
`]}),`
`]})]})}function h(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;function _(){return(_=e((()=>{g=o(),c(),t()})))()}var v,y,b,x,S,C,w;function T(){return(T=e((()=>{p(),_(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/Notification`,tags:[`autodocs`],parameters:{docs:{source:{format:!0,language:`html`},page:h}},render:({...e})=>f({...e}),argTypes:{type:{control:`select`,options:[`toast`,`modal`,`popover`,`msg`],description:'要呼叫的靜態方法；此範例也會把同名的 `type` 放進 options（toast 需要 `type: "toast"` 才不會出現確認/取消按鈕）',table:{category:`method`,defaultValue:{summary:`modal（options.type 未設定時）`},type:{summary:`string`}}},style:{control:`select`,options:[`default`,`bordered`,`accent`],if:{arg:`type`,eq:`toast`},description:`toast樣式`,table:{category:`method's parameters`,subcategory:`private property`,defaultValue:{summary:`accent`},type:{summary:`string`}}},backdrop:{control:`select`,options:[`static`,`dynamic`],if:{arg:`type`,eq:`modal`},description:`背景遮罩類型：static 點擊背景不會關閉、dynamic 點擊背景會關閉`,table:{category:`method's parameters`,subcategory:`private property`,defaultValue:{summary:`static`},type:{summary:`string`}}},backdropClasses:{control:`text`,if:{arg:`type`,eq:`modal`},description:"背景遮罩的額外 class（會接在 `backdrop` class 之後）",table:{category:`method's parameters`,subcategory:`private property`,defaultValue:{summary:`""`},type:{summary:`string`}}},closable:{control:`boolean`,if:{arg:`type`,eq:`modal`},description:"是否可以按 `esc` 鍵關閉 modal",table:{category:`method's parameters`,subcategory:`private property`,defaultValue:{summary:`false`},type:{summary:`boolean`}}},triggerType:{control:`select`,options:[`hover`,`click`,`none`],if:{arg:`type`,eq:`popover`},description:`觸發動作類型`,table:{category:`method's parameters`,subcategory:`private property`,defaultValue:{summary:`click`},type:{summary:`string`}}},offset:{control:`number`,if:{arg:`type`,eq:`popover`},description:`距離觸發元素的位置距離`,table:{category:`method's parameters`,subcategory:`private property`,defaultValue:{summary:`10`},type:{summary:`number`}}},countdown:{control:`number`,if:{arg:`type`,eq:`msg`},description:`自訂倒數消失時間(ms)`,table:{category:`method's parameters`,subcategory:`private property`,defaultValue:{summary:`1000`},type:{summary:`number`}}},theme:{control:`select`,options:[`light`,`dark`],description:`主題色系`,table:{category:`method's parameters`,defaultValue:{summary:`light`},type:{summary:`string`}}},maxWidth:{control:`text`,description:`通知視窗的最大寬度（CSS 值）`,table:{category:`method's parameters`,defaultValue:{summary:`null`},type:{summary:`string`}}},area:{control:`object`,description:"通知視窗的尺寸 `[寬, 高]`（CSS 值）",table:{category:`method's parameters`,defaultValue:{summary:`[auto, auto]`},type:{summary:`array`}}},icon:{control:`select`,options:[`confirm`,`error`,`notice`,`lock`,`download`],description:"視窗icon圖示（讀取 `notify-icons/<icon>.svg`；toast 也會依此設定配色）",table:{category:`method's parameters`,defaultValue:{summary:`undefined（不顯示）`},type:{summary:`string`}}},msgContent:{control:`text`,description:`訊息內容（以純文字顯示）`,table:{category:`method's parameters`,defaultValue:{summary:`null`},type:{summary:`string`}}},customContent:{control:`text`,description:`自訂內容：HTMLElement 或 HTML 字串（以 innerHTML 寫入，請勿放入未經處理的使用者輸入）`,table:{category:`method's parameters`,defaultValue:{summary:`null`},type:{summary:`string | HTMLElement`}}},msgTitle:{control:`text`,description:`通知視窗標題文字，如果不需要標題可以傳入空字串或是 "false"`,table:{category:`method's parameters`,defaultValue:{summary:`通知`},type:{summary:`string`}}},classes:{control:`object`,description:`自定義class陣列（modal、msg 設定 placement 時會保留）`,table:{category:`method's parameters`,defaultValue:{summary:`[]`},type:{summary:`array`}}},placement:{control:{type:`select`},options:[`right-bottom`,`right-top`,`left-bottom`,`left-top`,`center-bottom`,`center-top`,`center`],description:`彈出位置（popover 不適用，位置由 flowbite 依 trigger 決定）`,table:{category:`method's parameters`,defaultValue:{summary:`center`},type:{summary:`string`}}},confirm:{control:{type:`text`},description:"確認按鈕：文字字串，或 `[文字, callback]`（此處僅提供設定按鈕文字）；toast 不顯示",table:{category:`method's parameters`,defaultValue:{summary:`["確認", null]`},type:{summary:`string | array`}}},cancel:{control:{type:`text`},description:"取消按鈕：文字字串，或 `[文字, callback]`（此處僅提供設定按鈕文字）；toast 不顯示",table:{category:`method's parameters`,defaultValue:{summary:`["取消", null]`},type:{summary:`string | array`}}},btnList:{control:`object`,description:"除了確認及取消以外的按鈕 `[{ text, classes, icon, handler(e, config) }]`",table:{category:`method's parameters`,defaultValue:{summary:`[]`},type:{summary:`array`}}},handler:{control:!1,description:`綁定在 trigger 上的 click 事件；每次呼叫靜態方法都會再綁定一次（modal 未傳 trigger 時不綁定）`,table:{category:`method's parameters`,defaultValue:{summary:`null`},type:{summary:`function`}}}},args:{handler:v(),type:`msg`,theme:`light`,maxWidth:`auto`,area:[`auto`,`auto`],icon:`notice`,msgContent:`這是測試用通知內容`,msgTitle:`通知`,classes:[`notification`],placement:`left-top`,confirm:`確定`,cancel:`取消`,btnList:[],style:`accent`,backdrop:`static`,backdropClasses:`bg-gray-500/50`,closable:!1,triggerType:`click`,offset:10,countdown:1e3}},b={args:{type:`toast`,placement:`right-top`,msgContent:`動綠是昔毛叫這頭收乞高姐力司「黑枝乾」化氣星常每貝木嗎見雲黃巴事冬更珠，亭肖哪飯隻朱者英二活經貫綠「只地話入」卜風連語貓身陽黑空次司月她！還室意蝴士下卜後唱筆至旦民訴跑書向。後北愛升科訴把肖止聽對。`,customContent:`<div>...customDiv</div>`,maxWidth:`360px`}},x={args:{type:`modal`,icon:`lock`,msgTitle:`您的權限不足`,msgContent:`請前往xx專區進行登錄`,placement:`center`,confirm:[`馬上前往`,function(){alert(`to other links...`)}],cancel:`取消`,btnList:[{text:`前往`,classes:[`btn-primary`,`outline-btn`],handler:function(e,t){alert(`前往某網址`)}},{icon:`sticker.png`,text:`查看更多`,classes:[`btn-secondary`,`outline-btn`]}]}},S={args:{type:`popover`}},C={args:{type:`msg`,placement:`left-top`}},w=[`Toast`,`Modal`,`Popover`,`Msg`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    type: "toast",
    placement: "right-top",
    msgContent: "動綠是昔毛叫這頭收乞高姐力司「黑枝乾」化氣星常每貝木嗎見雲黃巴事冬更珠，亭肖哪飯隻朱者英二活經貫綠「只地話入」卜風連語貓身陽黑空次司月她！還室意蝴士下卜後唱筆至旦民訴跑書向。後北愛升科訴把肖止聽對。",
    customContent: \`<div>...customDiv</div>\`,
    maxWidth: "360px"
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    type: "modal",
    icon: "lock",
    msgTitle: "您的權限不足",
    msgContent: "請前往xx專區進行登錄",
    placement: "center",
    confirm: ["馬上前往", function () {
      alert("to other links...");
    }],
    cancel: "取消",
    btnList: [{
      text: "前往",
      classes: ["btn-primary", "outline-btn"],
      handler: function (e, config) {
        alert("前往某網址");
      }
    }, {
      icon: "sticker.png",
      text: "查看更多",
      classes: ["btn-secondary", "outline-btn"]
    }]
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    type: "popover"
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    type: "msg",
    placement: "left-top"
  }
}`,...C.parameters?.docs?.source}}}})))()}T();export{x as Modal,C as Msg,S as Popover,b as Toast,w as __namedExportsOrder,y as default};