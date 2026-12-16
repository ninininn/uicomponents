import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,o as n,r,s as i,u as a}from"./blocks-gwT75y1v.js";import{s as o}from"./chunk-W22LQPXL-BFH_Bymq.js";import{i as s,r as c}from"./react-DITjJg24.js";import{i as l,n as u,o as ee,r as d,t as f}from"./BaseCompo-Dty9CpKh.js";function p(e){let t=new w(`signal`,e);return[()=>(h(t),t.value),e=>{let n=typeof e==`function`?e(t.value):e;if(!Object.is(t.value,n)){t.value=n;for(let e of t.subs)e.type===`effect`&&E.get(e)?.schedule(),e.type===`computed`&&S(e)}},e=>{if(e.type===`signal`)throw Error(`A signal cannot subscribe to another node`);return g(e,t),()=>_(e,t)}]}function m(e,t){let n=C;C=e;try{return t()}finally{C=n}}function h(e){C&&g(C,e)}function g(e,t){if(e.type===`signal`)throw Error(`Signal nodes cannot depend on others`);e.deps.add(t),t.subs.add(e)}function _(e,t){e.deps.delete(t),t.subs.delete(e)}function v(e,t){for(let n=e.length-1;n>=0;n--){let r=e[n];try{r()}catch(e){t?.(e)}}e.length=0}function y(e){e.disposed||(D.add(e),!O&&k===0&&(O=!0,queueMicrotask(b)))}function b(){O=!1;let e=0;for(;D.size;){let t=Array.from(D);D.clear();for(let e of t)e.run();if(++e>1e4)throw Error(`Inffinite update loop`)}}function x(e){let t=new A(e);return t.run(),()=>t.dispose()}function S(e){if(e.type!==`computed`)return;let t=e;if(!t.stale){t.stale=!0;for(let t of e.subs)t.type===`computed`?S(t):t.type===`effect`&&E.get(t)?.schedule()}}var C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{C=null,w=class{constructor(e,t){switch(this.type=e,this.type){case`computed`:this.subs=new Set,this.deps=new Set;break;case`signal`:this.subs=new Set;break;case`effect`:this.deps=new Set}this.value=t}},T=new WeakMap,E={get:e=>T.get(e),set:(e,t)=>T.set(e,t),delete:e=>T.delete(e)},D=new Set,O=!1,k=0,A=class{constructor(e){this.node=new w(`effect`),this.cleanups=[],this.disposed=!1,this._fn=e,E.set(this.node,this)}run(){if(!this.disposed){v(this.cleanups);for(let e of[...this.node.deps])_(this.node,e);try{let e=m(this.node,this._fn);typeof e==`function`&&this.cleanups.push(e)}finally{}}}schedule(){y(this)}dispose(){if(!this.disposed){this.disposed=!0,v(this.cleanups);for(let e of[...this.node.deps])_(this.node,e);this.node.deps.clear(),E.delete(this.node)}}}})))()}var M,N,P,F;function I(){return(I=e((()=>{ee(),u(),j(),M={min:0,max:100,initValue:0,step:1,input:!1,range:!1,theme:`var(--color-primary-500)`,thumbImg:null,classes:[`slider`],handlers:null,disabled:!1},N=class extends f{constructor(...e){let{element:t,options:n}=l(e,`div`),r=n.disabled?`var(--color-gray-500)`:n.theme||`var(--color-primary-500)`;super(t,r),this.UItype=`Slider`,this.options=Object.assign({},M,n),this.disabled=this.options.disabled,this.defaultTheme=n.theme||M.theme,this._draggingIndex=null,this._checkRange();let[i,a]=p(this.options.initValue);this.getValue=i,this.setValue=a;let[o,s]=p(r);this.getTheme=o,this.setTheme=s,this.options.handlers&&(this.handlers=this.options.handlers),this.bar=new F(i,o),this.options.range?(this.thumb=[new P(i,o,this.options.thumbImg,0),new P(i,o,this.options.thumbImg,1)],this.childrens=[...this.thumb.map(e=>e.el),this.bar.el]):(this.thumb=new P(i,o,this.options.thumbImg),this.childrens=[this.thumb.el,this.bar.el]),this._init()}_init(){this.render();for(let e of this.childrens)this.el.appendChild(e);this._bindEvents(),this.setDisabled(this.disabled)}render(){this._checkRange(),d.addClass(this.el,this.options.classes),this.options.range&&d.setDataAttr(this.el,`slider`,`range`),this.disabled?d.addClass(this.el,[`disabled`]):d.removeClass(this.el,[`disabled`])}changeTheme(e){this.setTheme(e),super.setTheme(e)}setDisabled(e){this.disabled=e,this.changeTheme(this.disabled?`var(--color-gray-500)`:this.defaultTheme),this._updateDisabled()}_onPointerMove=e=>{e.preventDefault(),this._draggingIndex!==null&&this._setPointValue(e)};_onPointerUp=()=>{this._draggingIndex=null,this.offevent(this._removePointerMove),this.offevent(this._removePointerUp)};_onPointerDown(e,t){e.preventDefault(),this._draggingIndex=t,this._removePointerMove=this.onevent(e.currentTarget,`pointermove`,this._onPointerMove),this._removePointerUp=this.onevent(e.currentTarget,`pointerup`,this._onPointerUp)}_bindEvents(){(this.options.range?this.thumb:[this.thumb]).forEach((e,t)=>{this.onevent(e.el,`pointerdown`,e=>{e.currentTarget.setPointerCapture(e.pointerId),this._onPointerDown(e,t)})}),this.onevent(this.bar.el,`pointerdown`,e=>this._setPointValue(e))}_setPointValue(e){let t=this.getValue(),n=this.el.getBoundingClientRect(),r=(e.clientX-n.left)/n.width*100,i=Math.round(r/this.options.step)*this.options.step,a=Math.min(this.options.max,Math.max(0,i));if(a<this.options.min&&(a=this.options.min),this.options.range){let e=[...t];e[this._draggingIndex]=a,e[0]>e[1]&&e.reverse(),this.setValue(e)}else this.setValue(a);this.handlers&&this.handlers(this.getValue())}_checkRange(){let{initValue:e,range:t,min:n,max:r}=this.options;t?this.options.initValue=Array.isArray(e)?e:[e,r]:this.options.initValue=Array.isArray(e)?e[0]:e}_updateDisabled(){this.disabled?(super.destroy(),d.addClass(this.el,[`disabled`])):(this._bindEvents(),d.removeClass(this.el,[`disabled`]))}},P=class extends f{constructor(e,t,n=null,r=0){let i=document.createElement(`div`);super(i,t()),this._thumbIndex=r,this._thumbImg=n,this._init(),x(()=>{let t=e();this._setThumbValue(Array.isArray(t)?t[r]:t)}),x(()=>{super.setTheme(t())})}_init(){this.render()}render(){d.addClass(this.el,[`slider-thumb`]),d.setProp(this.el,`--bgColor`,this._theme),this._thumbImg&&(d.setProp(this.el,`--tmb-img`,`url(${this._thumbImg})`),d.addClass(this.el,[`custom-thumb`]))}_setThumbValue(e){this._thumbValue=e,this.el.style.left=`${e-5}%`}},F=class extends f{constructor(e,t){let n=document.createElement(`div`),r=document.createElement(`span`);r.classList.add(`mask`),super(n,t()),this.mask=r,this.options={...this.defaultOptions},this._init(),x(()=>{let t=e();this.startValue=Array.isArray(t)?t[0]:t,this._setBarValue(Array.isArray(t)?t[1]-t[0]:t)}),x(()=>{super.setTheme(t())})}get defaultOptions(){return{classes:[`slider-bar`]}}_init(){this.render(),this.el.appendChild(this.mask)}render(){d.addClass(this.el,this.options.classes),d.setProp(this.mask,`--bgColor`,this._theme)}_setBarValue(e){this._barValue=e,d.setProp(this.mask,`--slider-width`,`${e}%`),d.setProp(this.mask,`--start-point`,`${this.startValue}%`)}}})))()}var L,R;function z(){return(z=e((()=>{I(),L=e=>Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0)),R=({handlers:e,...t})=>{let n=document.createElement(`div`);n.className=`w-70 grid gap-2`;let r=document.createElement(`p`);r.className=`text-sm text-gray-500`;let i=e=>{r.textContent=`value：${JSON.stringify(e)}`},a=new N(L({...t,handlers:t=>{i(t),e?.(t)}}));return i(a.getValue()),n.append(a.el,r),n}})))()}function B(e){let t={blockquote:`blockquote`,br:`br`,code:`code`,h1:`h1`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(n,{isTemplate:!0,title:`How to use Slider`}),`
`,(0,H.jsx)(a,{}),`
`,(0,H.jsxs)(t.p,{children:[`適用 : 圖層清單、透明度、數值選擇；可以搭配其他元件如 Checkbox 來使用；繼承自 `,(0,H.jsx)(t.code,{children:`BaseComponent`}),`。`]}),`
`,(0,H.jsx)(i,{}),`
`,(0,H.jsx)(t.h1,{id:`controls`,children:`Controls`}),`
`,(0,H.jsx)(r,{}),`
`,(0,H.jsx)(t.hr,{}),`
`,(0,H.jsx)(t.h1,{id:`usage-api`,children:`Usage API`}),`
`,(0,H.jsxs)(t.p,{children:[`初始化 Slider 元件，帶入參數 `,(0,H.jsx)(t.code,{children:`element`}),` 及 `,(0,H.jsx)(t.code,{children:`options`}),` 物件，並設定內部屬性。
(兩參數皆為可選值，若沒有帶入則會套用內部預設值)`]}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-javascript`,children:`new Slider(element, options = {});
new Slider(options = {}); // 不帶 element 時會自動建立 <div>
`})}),`
`,(0,H.jsxs)(t.blockquote,{children:[`
`,(0,H.jsx)(t.h3,{id:`parameters-參數設定`,children:`parameters 參數設定`}),`
`]}),`
`,(0,H.jsxs)(t.ul,{children:[`
`,(0,H.jsxs)(t.li,{children:[`
`,(0,H.jsxs)(t.p,{children:[(0,H.jsx)(`span`,{className:`sb-unstyled font-black`,children:`element`}),`
`,(0,H.jsx)(`span`,{className:`sb-unstyled data-type element`,children:`HTMLElement`}),(0,H.jsx)(t.br,{}),`
`,`作為 Slider `,(0,H.jsx)(t.strong,{children:`根節點`}),`使用（不是外層容器）：元件會在這個節點加上 `,(0,H.jsx)(t.code,{children:`.slider`}),` class，並把 thumb、bar 放進去。`]}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-html`,children:`<div id="slider_1"></div>
`})}),`
`,(0,H.jsx)(`br`,{}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-javascript`,children:`const sliderEl = document.getElementById("slider_1");
const sliderInstance = new Slider(sliderEl, { initValue: 79 });
// sliderInstance.el === sliderEl
`})}),`
`,(0,H.jsx)(`br`,{}),`
`]}),`
`,(0,H.jsxs)(t.li,{children:[`
`,(0,H.jsxs)(t.p,{children:[(0,H.jsx)(`span`,{className:`sb-unstyled font-black`,children:` options`}),`
`,(0,H.jsx)(`span`,{className:`sb-unstyled data-type`,children:`object`}),(0,H.jsx)(t.br,{}),`
`,`各屬性傳入型別可參考上方 Control 說明，以下 option 設定值為內部預設值。`]}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-javascript`,children:`const sliderOptions = {
  min: 0,
  max: 100,
  initValue: 0,
  step: 1,
  input: false,   // 尚未實作
  range: false,
  theme: "var(--color-primary-500)",
  thumbImg: null,
  classes: ["slider"],
  handlers: null, // (value) => {}
  disabled: false,
};
`})}),`
`]}),`
`]}),`
`,(0,H.jsxs)(`div`,{className:`sb-unstyled note-msg`,children:[(0,H.jsx)(`span`,{children:`value 的計算方式`}),(0,H.jsxs)(`p`,{children:[`value 一律以 0–100（佔 Slider 寬度的百分比）計算，`,(0,H.jsx)(t.code,{children:`step`}),` 也以百分比為單位；`,(0,H.jsx)(t.code,{children:`min`}),`／`,(0,H.jsx)(t.code,{children:`max`}),` 只是限制可拖曳的範圍，不會改變刻度（例如 `,(0,H.jsx)(t.code,{children:`max: 200`}),` 仍只能到 100，`,(0,H.jsx)(t.code,{children:`min: 20`}),` 代表左側 20% 拖不到）。`]})]}),`
`,(0,H.jsxs)(`div`,{className:`sb-unstyled alert-msg`,children:[(0,H.jsx)(`span`,{children:`handlers 觸發時機`}),(0,H.jsx)(`p`,{children:(0,H.jsxs)(t.ul,{children:[`
`,(0,H.jsxs)(t.li,{children:[`點擊 bar、拖曳 thumb 時觸發；以 `,(0,H.jsx)(t.code,{children:`.setValue()`}),` 從外部改值時`,(0,H.jsx)(t.strong,{children:`不會`}),`觸發。`,(0,H.jsx)(`br`,{})]}),`
`,(0,H.jsxs)(t.li,{children:[`目前事件會被綁定兩次，每次操作 `,(0,H.jsx)(t.code,{children:`handlers`}),` 會被呼叫兩次；每呼叫一次 `,(0,H.jsx)(t.code,{children:`.setDisabled(false)`}),` 也會再多綁一組。`,(0,H.jsx)(`br`,{})]}),`
`,(0,H.jsxs)(t.li,{children:[`range 模式只能拖曳 thumb 改值；點擊 bar 不會改變 value，但仍會呼叫 `,(0,H.jsx)(t.code,{children:`handlers`}),`。`]}),`
`]})})]}),`
`,(0,H.jsx)(`br`,{}),`
`,(0,H.jsxs)(t.blockquote,{children:[`
`,(0,H.jsx)(t.h3,{id:`properties-內部屬性`,children:`properties 內部屬性`}),`
`,(0,H.jsx)(`span`,{class:`sb-unstyled data-type readonly`,children:`Read-only`}),`
`,(0,H.jsx)(`span`,{className:`sb-unstyled`,children:`可以操作的屬性皆須使用methods來更改`}),`
`]}),`
`,(0,H.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,H.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsxs)(`tr`,{className:`text-center`,children:[(0,H.jsx)(`td`,{children:`property`}),(0,H.jsx)(`td`,{children:`descriptions`})]})}),(0,H.jsxs)(`tbody`,{children:[(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{className:`font-bold`,children:`UItype`}),(0,H.jsx)(`td`,{children:`"Slider"`})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{className:`font-bold`,children:`options`}),(0,H.jsx)(`td`,{children:`合併預設值後的 options 參數設定`})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{className:`font-bold`,children:`disabled`}),(0,H.jsx)(`td`,{children:`目前是否為 disabled`})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{className:`font-bold`,children:`childrens`}),(0,H.jsxs)(`td`,{children:[`放進根節點的子節點（DOM 元素）：一般為 `,(0,H.jsx)(t.code,{children:`[thumb.el, bar.el]`}),`，range 時為 `,(0,H.jsx)(t.code,{children:`[thumb[0].el, thumb[1].el, bar.el]`}),`（禁止從外部更改）`]})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{className:`font-bold`,children:`thumb`}),(0,H.jsxs)(`td`,{children:[(0,H.jsx)(t.code,{children:`SliderThumb`}),` 子元件；range 時為兩個 `,(0,H.jsx)(t.code,{children:`SliderThumb`}),` 的陣列`]})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{className:`font-bold`,children:`bar`}),(0,H.jsxs)(`td`,{children:[(0,H.jsx)(t.code,{children:`SliderBar`}),` 子元件`]})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{className:`font-bold`,children:`handlers`}),(0,H.jsxs)(`td`,{children:[(0,H.jsx)(t.code,{children:`options.handlers`}),`（有傳入時才存在）`]})]})]})]})}),`
`,(0,H.jsx)(`br`,{}),`
`,(0,H.jsxs)(t.blockquote,{children:[`
`,(0,H.jsx)(t.h3,{id:`methods-方法`,children:`methods 方法`}),`
`,(0,H.jsx)(t.p,{children:`提供外部控制方法調整內部屬性值`}),`
`]}),`
`,(0,H.jsx)(`p`,{className:`sb-unstyled font-bold text-yellow-500`,children:`Quick reference`}),`
`,(0,H.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,H.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsxs)(`tr`,{className:`text-center`,children:[(0,H.jsx)(`td`,{children:`methods`}),(0,H.jsx)(`td`,{children:`descriptions`}),(0,H.jsx)(`td`,{children:`inherit`})]})}),(0,H.jsxs)(`tbody`,{children:[(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{children:(0,H.jsx)(t.code,{children:`.el`})}),(0,H.jsx)(`td`,{children:`回傳該元件渲染的 DOM 節點元素`}),(0,H.jsx)(`td`,{children:(0,H.jsx)(t.code,{children:`BaseComponent`})})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{children:(0,H.jsx)(t.code,{children:`.getValue()`})}),(0,H.jsx)(`td`,{children:`回傳該元件的 slider 數值`}),(0,H.jsx)(`td`,{})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{children:(0,H.jsx)(t.code,{children:`.setValue(val)`})}),(0,H.jsxs)(`td`,{children:[`傳入要設定的 slider 數值，如果是 range-type 則傳入 `,(0,H.jsx)(t.code,{children:`[ startVal, endVal ]`})]}),(0,H.jsx)(`td`,{})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{children:(0,H.jsx)(t.code,{children:`.getTheme()`})}),(0,H.jsx)(`td`,{children:`回傳目前主題色`}),(0,H.jsx)(`td`,{})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{children:(0,H.jsx)(t.code,{children:`.changeTheme(color)`})}),(0,H.jsx)(`td`,{children:`更改主題色`}),(0,H.jsx)(`td`,{})]}),(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`td`,{children:(0,H.jsx)(t.code,{children:`.setDisabled(boolean)`})}),(0,H.jsx)(`td`,{children:`更改顯示/操作與否`}),(0,H.jsx)(`td`,{})]})]})]})}),`
`,(0,H.jsx)(`span`,{className:`sb-unstyled methods`,children:`.el`}),`
`,(0,H.jsxs)(t.ul,{children:[`
`,(0,H.jsxs)(t.li,{children:[(0,H.jsx)(t.strong,{children:`Returns`}),(0,H.jsx)(t.br,{}),`
`,`回傳主元件的DOM節點(HTMLElement) - `,(0,H.jsx)(t.code,{children:`<div class="slider">`})]}),`
`]}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-javascript`,children:`let sliderElem = sliderInstance.el; // return an DOM HTMLElement
`})}),`
`,(0,H.jsx)(`span`,{className:`sb-unstyled methods`,children:`.getValue()`}),`
`,(0,H.jsxs)(t.ul,{children:[`
`,(0,H.jsxs)(t.li,{children:[(0,H.jsx)(t.strong,{children:`Returns`}),(0,H.jsx)(t.br,{}),`
`,`回傳該元件的 slider 數值，如果是range則會回傳一個陣列`]}),`
`]}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-javascript`,children:`let value = sliderInstance.getValue(); // 30
`})}),`
`,(0,H.jsx)(`span`,{className:`sb-unstyled methods`,children:`.setValue(val)`}),`
`,(0,H.jsxs)(t.ul,{children:[`
`,(0,H.jsxs)(t.li,{children:[(0,H.jsx)(t.strong,{children:`Parameters`}),(0,H.jsx)(t.br,{}),`
`,`傳入數值（0–100）更改value值，如果是range則傳入一陣列；不會經過 min/max/step 檢查，也不會觸發 `,(0,H.jsx)(t.code,{children:`handlers`})]}),`
`]}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-javascript`,children:`sliderInstance.setValue(45);
console.log(sliderInstance.getValue()); // 45
`})}),`
`,(0,H.jsx)(`span`,{className:`sb-unstyled methods`,children:`.changeTheme(color)`}),`
`,(0,H.jsxs)(t.ul,{children:[`
`,(0,H.jsxs)(t.li,{children:[(0,H.jsx)(t.strong,{children:`Parameters`}),(0,H.jsx)(t.br,{}),`
`,`參數可以放入 HEX 色碼或 CSS variable，用來改變主題色`]}),`
`]}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-javascript`,children:`sliderInstance.changeTheme("#878787");
`})}),`
`,(0,H.jsx)(`span`,{className:`sb-unstyled methods`,children:`.setDisabled(boolean)`}),`
`,(0,H.jsxs)(t.ul,{children:[`
`,(0,H.jsxs)(t.li,{children:[(0,H.jsx)(t.strong,{children:`Parameters`}),(0,H.jsx)(t.br,{}),`
`,`傳入boolean值更改disabled狀態；disabled 時主題色會改為灰色，恢復時回到 `,(0,H.jsx)(t.code,{children:`options.theme`}),`（未設定則為預設主題色）`]}),`
`]}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-javascript`,children:`sliderInstance.setDisabled(true); //Slider will become disabled
`})})]})}function V(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,H.jsx)(t,{...e,children:(0,H.jsx)(B,{...e})}):B(e)}var H;function U(){return(U=e((()=>{H=o(),c(),t()})))()}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{z(),U(),{fn:W,expect:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q=(e,t)=>{let n=e.querySelector(`.slider-bar`),r=e.querySelector(`.slider`).getBoundingClientRect();n.dispatchEvent(new PointerEvent(`pointerdown`,{bubbles:!0,clientX:r.left+r.width*t/100,clientY:r.top}))},J={title:`Components/Slider`,tags:[`autodocs`],parameters:{docs:{source:{format:!0,language:`html`},page:V}},render:e=>R(e),argTypes:{handlers:{control:!1,description:`callback function，參數為目前 value（range 時為陣列）；點擊 bar 或拖曳 thumb 時觸發（目前每次會被呼叫兩次）`,table:{category:`options parameter`,defaultValue:{summary:`null`},type:{summary:`function`}}},initValue:{control:`object`,description:"初始值（0–100）；range 時傳入陣列 `[start, end]`，只傳數字時為 `[initValue, max]`",table:{category:`options parameter`,defaultValue:{summary:`0`},type:{summary:`number | array`}}},range:{control:`boolean`,description:`控制雙向slider功能（range 時只能拖曳 thumb，點擊 bar 不會改變 value）`,table:{category:`options parameter`,defaultValue:{summary:`false`},type:{summary:`boolean`}}},min:{control:`number`,description:`可拖曳的最小值。value 以 0–100（寬度百分比）計算，min 只限制下限`,table:{category:`options parameter`,defaultValue:{summary:`0`},type:{summary:`number`}}},max:{control:`number`,description:`可拖曳的最大值（超過 100 沒有作用）`,table:{category:`options parameter`,defaultValue:{summary:`100`},type:{summary:`number`}}},step:{control:`number`,description:`間隔（以百分比計算）`,table:{category:`options parameter`,defaultValue:{summary:`1`},type:{summary:`number`}}},thumbImg:{control:`text`,description:`客製thumb圖示，可以放入圖片路徑來使用`,table:{category:`options parameter`,defaultValue:{summary:`null`},type:{summary:`string`}}},theme:{control:{type:`color`,presetColors:[`var(--color-yellow-500)`]},description:`Slider主題色，可以傳入css variables 或是 HEX 色碼`,table:{category:`options parameter`,subcategory:`Inherits BaseComponent`,defaultValue:{summary:`var(--color-primary-500)`},type:{summary:`string`}}},classes:{control:`object`,description:`加在根節點上的 class`,table:{category:`options parameter`,defaultValue:{summary:`["slider"]`},type:{summary:`array`}}},disabled:{control:`boolean`,description:`是否為disabled狀態（主題色改為灰色並移除操作），可以搭配Checkbox元件(傳入checked值)使用`,table:{category:`options parameter`,defaultValue:{summary:`false`},type:{summary:`boolean`}}},input:{control:!1,description:`是否顯示輸入框（**尚未實作**）`,table:{category:`options parameter`,defaultValue:{summary:`false`},type:{summary:`boolean`}}}},args:{handlers:W()}},Y={args:{initValue:30,range:!1,step:1,disabled:!1,theme:`#8bd7bb`,min:0,max:100},play:async({canvasElement:e,args:t})=>{let n=e.querySelector(`p`);await G(n.textContent).toBe(`value：30`),q(e,50),await K(()=>G(n.textContent).toBe(`value：50`)),await G(t.handlers).toHaveBeenLastCalledWith(50),q(e,30),await K(()=>G(n.textContent).toBe(`value：30`))}},X={args:{initValue:30,range:!1,step:1,disabled:!1,theme:`#8bd7bb`,min:0,max:100,thumbImg:`/sticker.png`}},Z={args:{initValue:[24,64],range:!0,step:1,disabled:!1,theme:`#8bd7bb`,min:0,max:100}},Q=[`defaultSlider`,`customSlider`,`rangeSlider`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    initValue: 30,
    range: false,
    step: 1,
    disabled: false,
    theme: "#8bd7bb",
    min: 0,
    max: 100
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const status = canvasElement.querySelector("p");
    await expect(status.textContent).toBe("value：30");
    pointAt(canvasElement, 50);
    await waitFor(() => expect(status.textContent).toBe("value：50"));
    await expect(args.handlers).toHaveBeenLastCalledWith(50);

    //還原
    pointAt(canvasElement, 30);
    await waitFor(() => expect(status.textContent).toBe("value：30"));
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    initValue: 30,
    range: false,
    step: 1,
    disabled: false,
    theme: "#8bd7bb",
    min: 0,
    max: 100,
    thumbImg: "/sticker.png"
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    initValue: [24, 64],
    range: true,
    step: 1,
    disabled: false,
    theme: "#8bd7bb",
    min: 0,
    max: 100
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Q as __namedExportsOrder,X as customSlider,J as default,Y as defaultSlider,Z as rangeSlider};