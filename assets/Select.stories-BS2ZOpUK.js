import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,o as n,r,s as i,u as a}from"./blocks-gwT75y1v.js";import{s as o}from"./chunk-W22LQPXL-BFH_Bymq.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./Select-Cjtf4McN.js";var d;function f(){return(f=e((()=>{l(),d=({target:e,trigger:t,filter:n=!1,filterHandler:r,changeHandler:i})=>{let a=n?{filter:!0,filterHandler:r}:null,o=document.createElement(`p`);o.className=`text-sm text-gray-500`;let s=function(e){o.textContent=`change：value=${this.value}`,i?.call(this,e)},c;if(Array.isArray(t))c=new u(e,t,a,s);else{let n=document.createElement(`div`);n.innerHTML=`
            <h3 class="input-label">title</h3>
            <label class="label input-label">
                <input type="text" class="select-input" />
            </label>
            <ul id="${e}" class="select-item"></ul>
            <select id="${e}_select" class="select dropdown-select">
                <option value="a">A</option>
                <option value="b">B</option>
                <option value="c">C</option>
            </select>
        `;let r=n.querySelector(`#${e}`),i=r.previousElementSibling.querySelector(t);c=new u(r,i,a,s)}o.textContent=`value=${c.getBindSelect().value}`,c.containerEl.classList.add(`flex`,`gap-3`,`items-center`);let l=document.createElement(`div`);return l.className=`grid gap-2`,l.append(c.containerEl,o),l}})))()}function p(e){let t={blockquote:`blockquote`,br:`br`,code:`code`,h1:`h1`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(n,{isTemplate:!0,title:`How to use Select`}),`
`,(0,h.jsx)(a,{}),`
`,(0,h.jsxs)(t.p,{children:[`適用 : 下拉選單項目；繼承自 Flowbite `,(0,h.jsx)(t.code,{children:`Dropdown`}),` 元件（不是 `,(0,h.jsx)(t.code,{children:`BaseComponent`}),`，因此沒有 `,(0,h.jsx)(t.code,{children:`.el`}),`、`,(0,h.jsx)(t.code,{children:`UItype`}),`）。`]}),`
`,(0,h.jsxs)(t.p,{children:[`以 `,(0,h.jsx)(t.code,{children:`<input>`}),`（trigger）+ `,(0,h.jsx)(t.code,{children:`<ul>`}),`（target）呈現選單，並同步一個隱藏的 `,(0,h.jsx)(t.code,{children:`<select>`}),`（`,(0,h.jsx)(t.code,{children:`.dropdown-select`}),`）保存實際的 value。`]}),`
`,(0,h.jsx)(i,{}),`
`,(0,h.jsx)(t.h1,{id:`controls`,children:`Controls`}),`
`,(0,h.jsxs)(t.p,{children:[`這邊僅列出幾項可設定參數值，內部屬性請參考`,(0,h.jsx)(t.strong,{children:`properties內部屬性`}),`區塊。`]}),`
`,(0,h.jsx)(r,{}),`
`,(0,h.jsx)(t.hr,{}),`
`,(0,h.jsx)(t.h1,{id:`usage-api`,children:`Usage API`}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`new Select(target, trigger, bindFilteroption = null, changeHandler = null);
`})}),`
`,(0,h.jsxs)(t.blockquote,{children:[`
`,(0,h.jsx)(t.h3,{id:`initial-初始化`,children:`Initial 初始化`}),`
`,(0,h.jsx)(t.p,{children:`使用 Select 元件時，初始化方式可以分為兩種 : (主要差異在target及trigger帶入的值)`}),`
`]}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(t.strong,{children:`有已知節點`}),` : 帶入已知 DOM 節點
已經有靜態節點或是可以抓取到的DOM節點時，直接作為參數帶入綁定`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`let container = document.createElement("div");
container.innerHTML = \`
        <h3 class="input-label">title</h3>
        <label class="label input-label">
            <input type="text" class="select-input" />
        </label>
        <ul id="test_dropdown" class="select-item"></ul>
        <select id="test" class="select dropdown-select">
            <option value="a">A</option>
            <option value="b">B</option>
            <option value="c">C</option>
        </select>
  \`;

let target = container.querySelector("#test_dropdown");
let trigger = target.previousElementSibling.querySelector(".select-input");

let selectInstance = new Select(target, trigger);
`})}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`<select>`}),` 必須是 `,(0,h.jsx)(t.code,{children:`<ul>`}),` 的`,(0,h.jsx)(t.strong,{children:`下一個相鄰節點`}),`（`,(0,h.jsx)(t.code,{children:`nextElementSibling`}),`），元件會以它作為 `,(0,h.jsx)(t.code,{children:`bindSelect`}),`。`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`<ul>`}),` 沒有任何 `,(0,h.jsx)(t.code,{children:`<li>`}),` 時，會依 `,(0,h.jsx)(t.code,{children:`<select>`}),` 的 `,(0,h.jsx)(t.code,{children:`<option>`}),` 自動產生。`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`containerEl`}),` 為 `,(0,h.jsx)(t.code,{children:`<ul>`}),` 的 `,(0,h.jsx)(t.code,{children:`parentElement`}),`。`]}),`
`]}),`
`]}),`
`]}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(t.strong,{children:`target 帶入字串、trigger 帶入選項陣列`}),`：由元件自動產生 `,(0,h.jsx)(t.code,{children:`<input>`}),`、`,(0,h.jsx)(t.code,{children:`<ul>`}),`、`,(0,h.jsx)(t.code,{children:`<select>`})]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`const selectOptions = [
  { value: "1", text: "One" },
  { value: "2", text: "Two", selected: true },
];
let selectInstance = new Select("test_2", selectOptions);
container.appendChild(selectInstance.containerEl);
`})}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[`產生的 `,(0,h.jsx)(t.code,{children:`<select>`}),` id 為 `,(0,h.jsx)(t.code,{children:`target`}),`，`,(0,h.jsx)(t.code,{children:`<ul>`}),` id 為 `,(0,h.jsx)(t.code,{children:"`${target}_select`"}),`。`]}),`
`,(0,h.jsxs)(t.li,{children:[`所有節點會包在新建立的 `,(0,h.jsx)(t.code,{children:`<div class="w-full">`}),`（`,(0,h.jsx)(t.code,{children:`containerEl`}),`）中，需自行放進畫面。`]}),`
`]}),`
`]}),`
`]}),`
`,(0,h.jsxs)(`div`,{className:`sb-unstyled note-msg`,children:[(0,h.jsx)(`span`,{children:`初始值`}),(0,h.jsxs)(`p`,{children:[`以 `,(0,h.jsx)(t.code,{children:`<select>`}),` 目前選中的 `,(0,h.jsx)(t.code,{children:`<option>`}),` 為初始值（選項陣列可用 `,(0,h.jsx)(t.code,{children:`selected: true`}),` 指定，否則為第一項）；沒有任何選項時為空值。`]})]}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsxs)(t.blockquote,{children:[`
`,(0,h.jsx)(t.h3,{id:`parameters-參數設定`,children:`parameters 參數設定`}),`
`]}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[`
`,(0,h.jsx)(`span`,{className:`sb-unstyled font-black`,children:`target`}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled data-type element`,children:`HTMLElement`}),`
`,(0,h.jsx)(`span`,{children:` | `}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled data-type`,children:`string`}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-html`,children:`<!-- 基本下拉選單結構 -->
<h3 class="input-label">title</h3>
<label class="label input-label">
  <input type="text" class="select-input" />
</label>
<ul id="example_dropdown" class="select-item"></ul>
<select id="example" class="select dropdown-select"></select>
`})}),`
`]}),`
`]}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(`span`,{className:`sb-unstyled font-black`,children:`trigger`}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled data-type element`,children:`HTMLElement`}),`
`,(0,h.jsx)(`span`,{children:` | `}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled data-type arr`,children:`Array`}),(0,h.jsx)(t.br,{}),`
`,`trigger 可以是 `,(0,h.jsx)(t.code,{children:`<input>`}),` 節點，或是把要設定的選項物件以陣列形式傳入 :`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`const selectOptions=[
  {value:"a",text:"A"},
  {value:"b",text:"B", selected: true}, // selected 為選填
  {value:"c",text:"C"},
];
`})}),`
`]}),`
`]}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[`
`,(0,h.jsx)(`span`,{className:`sb-unstyled font-black`,children:`changeHandler`}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled data-type`,children:`function`}),`
`,(0,h.jsxs)(t.p,{children:[`綁定到 `,(0,h.jsx)(t.code,{children:`<select>`}),` 的 change 事件，`,(0,h.jsx)(t.code,{children:`this`}),` 為 `,(0,h.jsx)(t.code,{children:`<select>`}),`。點擊選項時元件會更新 `,(0,h.jsx)(t.code,{children:`<select>`}),` 的 value 並觸發 change。`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`function testChange(event) {
  console.log("value:", this.value);
}
let selectInstance = new Select(target, trigger, null, testChange);

// 點擊選項 "A" 後
// value: "a"
`})}),`
`]}),`
`]}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[`
`,(0,h.jsx)(`span`,{className:`sb-unstyled font-black`,children:`bindFilteroption`}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled data-type`,children:`object`}),`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(t.code,{children:`{ filter: boolean, filterHandler: function }`}),`。`,(0,h.jsx)(t.code,{children:`filter`}),` 為 `,(0,h.jsx)(t.code,{children:`true`}),` 且 trigger 為 `,(0,h.jsx)(t.code,{children:`<input>`}),` 時，focus 時會解除 readOnly，並把 `,(0,h.jsx)(t.code,{children:`filterHandler`}),` 綁定到 `,(0,h.jsx)(t.code,{children:`<input>`}),` 的 input 事件（`,(0,h.jsx)(t.code,{children:`this`}),` 為 `,(0,h.jsx)(t.code,{children:`<input>`}),`）。`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`//基本 filterHandler 函式，為打字過濾篩選效果
function filterItem() {
  let inputValue = this.value;
  let ownli = this.parentNode.parentNode.querySelectorAll(".select-item li");
  ownli.forEach((li) => {
    li.textContent.includes(inputValue)
      ? li.classList.remove("hidden")
      : li.classList.add("hidden");
  });
}

const bindFilteroption = { filter: true, filterHandler: filterItem };

let instance = new Select(target, trigger, bindFilteroption);
`})}),`
`]}),`
`]}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsxs)(t.blockquote,{children:[`
`,(0,h.jsx)(t.h3,{id:`properties-內部屬性`,children:`properties 內部屬性`}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled data-type readonly`,children:`Read-only`}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled`,children:`可以操作的屬性皆須使用methods來更改`}),`
`]}),`
`,(0,h.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,h.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,h.jsx)(`thead`,{children:(0,h.jsxs)(`tr`,{className:`text-center`,children:[(0,h.jsx)(`td`,{children:`property`}),(0,h.jsx)(`td`,{children:`default`}),(0,h.jsx)(`td`,{children:`type`}),(0,h.jsx)(`td`,{children:`descriptions`})]})}),(0,h.jsxs)(`tbody`,{children:[(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:`bindSelect`}),(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`<select>`})}),(0,h.jsx)(`td`,{children:`HTMLElement`}),(0,h.jsxs)(`td`,{children:[`該下拉選單綁定的`,(0,h.jsx)(t.code,{children:`<select>`}),`節點元素`]})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:`dropdownChildren`}),(0,h.jsx)(`td`,{children:`-`}),(0,h.jsx)(`td`,{children:`HTMLCollection`}),(0,h.jsxs)(`td`,{children:[(0,h.jsx)(t.code,{children:`<ul>`}),` 的子節點（`,(0,h.jsx)(t.code,{children:`<li>`}),`）`]})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:`optValuePair`}),(0,h.jsx)(`td`,{children:`-`}),(0,h.jsx)(`td`,{children:`Object`}),(0,h.jsx)(`td`,{children:(0,h.jsxs)(t.p,{children:[`目前選中項目 `,(0,h.jsx)(t.code,{children:`{ value, text }`}),`；value 為`,(0,h.jsx)(t.code,{children:`<option>`}),`的value值、text 則為`,(0,h.jsx)(t.code,{children:`<option>`}),`的節點文字。沒有選項時為 `,(0,h.jsx)(t.code,{children:`{ value: "", text: "" }`})]})})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:`ifAll`}),(0,h.jsx)(`td`,{children:`undefined`}),(0,h.jsx)(`td`,{children:`Boolean`}),(0,h.jsxs)(`td`,{children:[`初始值為「不拘」或「全部」時為 `,(0,h.jsx)(t.code,{children:`true`}),`；之後 `,(0,h.jsx)(t.code,{children:`renderDropdownChildren()`}),` 會自動補上「不拘」選項（value 為 `,(0,h.jsx)(t.code,{children:`"all"`}),`）`]})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:`ifMap`}),(0,h.jsx)(`td`,{children:`undefined`}),(0,h.jsx)(`td`,{children:`Boolean`}),(0,h.jsxs)(`td`,{children:[`初始值為「目前圖面範圍」時為 `,(0,h.jsx)(t.code,{children:`true`}),`（同時 `,(0,h.jsx)(t.code,{children:`ifAll`}),` 也為 `,(0,h.jsx)(t.code,{children:`true`}),`）；之後 `,(0,h.jsx)(t.code,{children:`renderDropdownChildren()`}),` 會自動補上「目前圖面範圍」選項（value 為 `,(0,h.jsx)(t.code,{children:`"map"`}),`）`]})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:`containerEl`}),(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`<div>`})}),(0,h.jsx)(`td`,{children:`HTMLElement`}),(0,h.jsxs)(`td`,{children:[`預設會去抓target的parentElement，如果傳入的參數不是DOM節點，會在生成時建立一個`,(0,h.jsx)(t.code,{children:`<div>`}),`並包覆所有子節點作為parentElement`]})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:`changeHandler`}),(0,h.jsx)(`td`,{children:`-`}),(0,h.jsx)(`td`,{children:`function`}),(0,h.jsxs)(`td`,{children:[`已 bind 到 `,(0,h.jsx)(t.code,{children:`<select>`}),` 的 change 函式（有傳入時才存在）`]})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:`bindFilteroption`}),(0,h.jsx)(`td`,{children:`-`}),(0,h.jsx)(`td`,{children:`object`}),(0,h.jsxs)(`td`,{children:[`過濾設定（trigger 為 `,(0,h.jsx)(t.code,{children:`<input>`}),` 且有傳入時才存在）`]})]})]})]})}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsxs)(t.blockquote,{children:[`
`,(0,h.jsx)(t.h3,{id:`methods-方法`,children:`methods 方法`}),`
`,(0,h.jsx)(t.p,{children:`提供外部控制方法調整內部屬性值`}),`
`]}),`
`,(0,h.jsx)(`p`,{className:`sb-unstyled font-bold text-yellow-500`,children:`Quick reference`}),`
`,(0,h.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,h.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,h.jsx)(`thead`,{children:(0,h.jsxs)(`tr`,{className:`text-center`,children:[(0,h.jsx)(`td`,{children:`methods`}),(0,h.jsx)(`td`,{children:`descriptions`}),(0,h.jsx)(`td`,{children:`inherit`})]})}),(0,h.jsxs)(`tbody`,{children:[(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:(0,h.jsx)(t.code,{children:`.show()`})}),(0,h.jsx)(`td`,{children:`顯示綁定的下拉選單`}),(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`flowbiteDropdown`})})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:(0,h.jsx)(t.code,{children:`.hide()`})}),(0,h.jsx)(`td`,{children:`隱藏綁定的下拉選單`}),(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`flowbiteDropdown`})})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-bold`,children:(0,h.jsx)(t.code,{children:`.toggle()`})}),(0,h.jsx)(`td`,{children:`切換綁定的下拉選單顯示與否`}),(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`flowbiteDropdown`})})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`.getdropDownInstance()`})}),(0,h.jsx)(`td`,{children:`回傳該元件instance object`}),(0,h.jsx)(`td`,{})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`.getDropdownChildren()`})}),(0,h.jsxs)(`td`,{children:[`回傳 `,(0,h.jsx)(t.code,{children:`dropdownChildren`}),` 屬性`]}),(0,h.jsx)(`td`,{})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`.getTargetDropdown()`})}),(0,h.jsxs)(`td`,{children:[`回傳 `,(0,h.jsx)(t.code,{children:`<ul>`}),` 節點`]}),(0,h.jsx)(`td`,{})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`.getBindSelect()`})}),(0,h.jsxs)(`td`,{children:[`回傳 `,(0,h.jsx)(t.code,{children:`<select>`}),` 節點`]}),(0,h.jsx)(`td`,{})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`.clearDropdown()`})}),(0,h.jsxs)(`td`,{children:[`清除 `,(0,h.jsx)(t.code,{children:`<ul>`}),`&`,(0,h.jsx)(t.code,{children:`<select>`}),`子節點`]}),(0,h.jsx)(`td`,{})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`.renderDropdownChildren(newliChild, newoptChild, text, optValue)`})}),(0,h.jsxs)(`td`,{children:[`加入一個選項(單純渲染節點、不改value)；通常會接著搭配 `,(0,h.jsx)(t.code,{children:`.updateValue()`}),`使用`]}),(0,h.jsx)(`td`,{})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`.updateValue()`})}),(0,h.jsxs)(`td`,{children:[`依 `,(0,h.jsx)(t.code,{children:`<select>`}),` 目前選中的 option 更新 `,(0,h.jsx)(t.code,{children:`optValuePair`}),` 與 `,(0,h.jsx)(t.code,{children:`<input>`}),` 文字；沒有任何 `,(0,h.jsx)(t.code,{children:`<li>`}),` 時清空選取`]}),(0,h.jsx)(`td`,{})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{children:(0,h.jsx)(t.code,{children:`.getMatchValue(text)`})}),(0,h.jsxs)(`td`,{children:[`依選項文字找出 `,(0,h.jsx)(t.code,{children:`{ value, text }`}),`；找不到時回傳 `,(0,h.jsx)(t.code,{children:`undefined`}),` 並在 console 輸出錯誤`]}),(0,h.jsx)(`td`,{})]})]})]})}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled methods`,children:`.show()`}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled methods`,children:`.hide()`}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled methods`,children:`.toggle()`}),`
`,(0,h.jsx)(`a`,{className:`sb-unstyled linkout`,href:`https://flowbite.com/docs/components/dropdowns/`,children:` more in flowbite docs`}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`let selectInstance = new Select(target, trigger);

selectInstance.show(); //list show
selectInstance.hide(); //list hide
selectInstance.toggle(); //switch list visible
`})}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled methods`,children:`.getDropdownChildren()`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.strong,{children:`Returns`}),(0,h.jsx)(t.br,{}),`
`,`回傳`,(0,h.jsx)(t.code,{children:`dropdownChildren`}),`屬性`]}),`
`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`let children = selectInstance.getDropdownChildren();
`})}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled methods`,children:`.getTargetDropdown()`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.strong,{children:`Returns`}),(0,h.jsx)(t.br,{}),`
`,`回傳targetEl屬性(也就是`,(0,h.jsx)(t.code,{children:`<ul>`}),`)`]}),`
`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`let target = selectInstance.getTargetDropdown();
`})}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled methods`,children:`.getBindSelect()`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.strong,{children:`Returns`}),(0,h.jsx)(t.br,{}),`
`,`回傳bindSelect屬性(也就是`,(0,h.jsx)(t.code,{children:`<select>`}),`)`]}),`
`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`let select = selectInstance.getBindSelect();
`})}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled methods`,children:`.clearDropdown()`}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`selectInstance.clearDropdown(); //children will be clear 
`})}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled methods`,children:`.renderDropdownChildren(newliChild, newoptChild, text, optValue = null)`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.strong,{children:`Parameters`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`newliChild`}),`: `,(0,h.jsx)(t.code,{children:`<li>`}),`節點`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`newoptChild`}),`: `,(0,h.jsx)(t.code,{children:`<option>`}),`節點（可為 `,(0,h.jsx)(t.code,{children:`null`}),`，只加入 `,(0,h.jsx)(t.code,{children:`<li>`}),`）`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`text`}),`: 選項文字`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`optValue`}),`: 指定 `,(0,h.jsx)(t.code,{children:`<option>`}),` value 值；未指定時以 `,(0,h.jsx)(t.code,{children:`text`}),` 為 value`]}),`
`]}),`
`]}),`
`,(0,h.jsxs)(t.li,{children:[`文字為空（或 `,(0,h.jsx)(t.code,{children:`optValue`}),` 為 `,(0,h.jsx)(t.code,{children:`" "`}),`）時顯示為 `,(0,h.jsx)(t.code,{children:`-`})]}),`
`,(0,h.jsxs)(t.li,{children:[`若 `,(0,h.jsx)(t.code,{children:`<select>`}),` 已有相同文字的選項，則不會加入`]}),`
`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`let li = document.createElement("li");
let opt = document.createElement("option");

selectInstance.renderDropdownChildren(li, opt, "AA", "1");
`})}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled methods`,children:`.updateValue()`}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`selectInstance.clearDropdown();
data.forEach(({ text, value }) => {
  selectInstance.renderDropdownChildren(
    document.createElement("li"),
    document.createElement("option"),
    text,
    value
  );
});
selectInstance.updateValue();
`})}),`
`,(0,h.jsx)(`span`,{className:`sb-unstyled methods`,children:`.getMatchValue(text)`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.strong,{children:`Returns`}),(0,h.jsx)(t.br,{}),`
`,(0,h.jsx)(t.code,{children:`{ value, text }`}),` | `,(0,h.jsx)(t.code,{children:`undefined`})]}),`
`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-javascript`,children:`selectInstance.getMatchValue("AA"); // { value: "1", text: "AA" }
`})})]})}function m(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=o(),c(),t()})))()}function _(){let e=this.value;this.parentNode.parentNode.querySelectorAll(`.select-item li`).forEach(t=>{t.textContent.includes(e)?t.classList.remove(`hidden`):t.classList.add(`hidden`)})}var v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{f(),g(),{fn:v,expect:y,userEvent:b,within:x,waitFor:S}=__STORYBOOK_MODULE_TEST__,C=[{value:`1`,text:`近1年交易`},{value:`2`,text:`近2年交易`},{value:`3`,text:`近3年交易`},{value:`4`,text:`近4年交易`},{value:`5`,text:`近5年交易`},{value:`0`,text:`交易時間不拘`,selected:!0}],w={title:`Components/Select`,tags:[`autodocs`],parameters:{docs:{source:{format:!0,language:`html`},page:m}},render:e=>d(e),argTypes:{target:{control:`text`,type:{required:!0},description:"目標節點 `<ul>`。可帶入節點，或帶入字串（trigger 為陣列時，作為產生的 `<select>` id）",table:{type:{summary:`HTMLElement | string`}}},trigger:{control:`object`,type:{required:!0},description:"觸發元素 `<input>`；或帶入選項陣列 `[{ value, text, selected? }]`，由元件自動產生 `<input>`、`<select>`",table:{type:{summary:`HTMLElement | Array`}}},bindFilteroption:{control:!1,description:"第三個參數，開啟過濾功能的設定物件 `{ filter, filterHandler }`；此範例由下方 `filter`、`filterHandler` 組成",table:{defaultValue:{summary:`null`},type:{summary:`object`}}},filter:{control:`boolean`,description:"是否開啟過濾功能（trigger 為 `<input>` 時才有效）",table:{category:`bindFilteroption`,defaultValue:{summary:`false`},type:{summary:`boolean`}}},filterHandler:{control:!1,description:"過濾函式，綁定在 trigger `<input>` 的 input 事件，`this` 為 `<input>`",table:{category:`bindFilteroption`,defaultValue:{summary:`null`},type:{summary:`function`}}},changeHandler:{control:!1,description:"綁定在 `<select>` 的 change 事件，`this` 為 `<select>`",table:{defaultValue:{summary:`null`},type:{summary:`function`}}}},args:{target:`example_select`,trigger:C,filter:!1,filterHandler:_,changeHandler:v()}},T={play:async({canvasElement:e,args:t})=>{let n=x(e),r=e.querySelector(`.select-input`),i=e.querySelector(`select`);await y(r.value).toBe(`交易時間不拘`),await y(i.value).toBe(`0`),await b.click(r),await b.click(n.getByText(`近2年交易`,{selector:`li`})),await y(r.value).toBe(`近2年交易`),await y(i.value).toBe(`2`),await y(t.changeHandler).toHaveBeenCalled(),await b.click(r),await b.click(n.getByText(`交易時間不拘`,{selector:`li`})),await S(()=>y(i.value).toBe(`0`))}},E={args:{target:`filter_select`,filter:!0},play:async({canvasElement:e})=>{let t=x(e),n=e.querySelector(`.select-input`),r=()=>[...e.querySelectorAll(`.select-item li`)].filter(e=>!e.classList.contains(`hidden`));await b.click(n),await b.clear(n),await b.type(n,`3`),await y(r().map(e=>e.textContent)).toEqual([`近3年交易`]),await b.clear(n),await y(r()).toHaveLength(6),await b.click(t.getByText(`交易時間不拘`,{selector:`li`})),await S(()=>y(n.value).toBe(`交易時間不拘`))}},D={args:{target:`dom_select`,trigger:`.select-input`},parameters:{controls:{exclude:[`target`,`trigger`]}}},O=[`defaultSelect`,`WithFilter`,`FromExistingDom`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvasElement.querySelector(".select-input");
    const select = canvasElement.querySelector("select");
    await expect(input.value).toBe("交易時間不拘");
    await expect(select.value).toBe("0");
    await userEvent.click(input);
    await userEvent.click(canvas.getByText("近2年交易", {
      selector: "li"
    }));
    await expect(input.value).toBe("近2年交易");
    await expect(select.value).toBe("2");
    await expect(args.changeHandler).toHaveBeenCalled();

    //還原
    await userEvent.click(input);
    await userEvent.click(canvas.getByText("交易時間不拘", {
      selector: "li"
    }));
    await waitFor(() => expect(select.value).toBe("0"));
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    target: "filter_select",
    filter: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvasElement.querySelector(".select-input");
    const visibleItems = () => [...canvasElement.querySelectorAll(".select-item li")].filter(li => !li.classList.contains("hidden"));
    await userEvent.click(input);
    await userEvent.clear(input);
    await userEvent.type(input, "3");
    await expect(visibleItems().map(li => li.textContent)).toEqual(["近3年交易"]);

    //還原：清空過濾文字並選回預設項目
    await userEvent.clear(input);
    await expect(visibleItems()).toHaveLength(6);
    await userEvent.click(canvas.getByText("交易時間不拘", {
      selector: "li"
    }));
    await waitFor(() => expect(input.value).toBe("交易時間不拘"));
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    target: "dom_select",
    trigger: ".select-input"
  },
  parameters: {
    controls: {
      exclude: ["target", "trigger"]
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}k();export{D as FromExistingDom,E as WithFilter,O as __namedExportsOrder,w as default,T as defaultSelect};