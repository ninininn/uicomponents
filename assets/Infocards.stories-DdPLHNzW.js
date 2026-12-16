import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,o as n,r,s as i,u as a}from"./blocks-gwT75y1v.js";import{s as o}from"./chunk-W22LQPXL-BFH_Bymq.js";import{i as s,r as c}from"./react-DITjJg24.js";import{a as l,i as u,s as d}from"./Utils-UtpDOmh6.js";import{n as f,t as p}from"./BaseCompo-Dty9CpKh.js";import{n as m,t as h}from"./Notification-Zk4AK2Ii.js";import{n as g,t as _}from"./Select-Cjtf4McN.js";var v,y,b,x;function S(){return(S=e((()=>{l(),f(),m(),v={cardSize:1,closable:!0,minimize:!0},y=class extends p{constructor(e,t={}){let{cardSize:n=v.cardSize,closable:r=v.closable,minimize:i=v.minimize}=t,a=document.createElement(`div`);if(a.classList.add(`card`),a.innerHTML=`<div class="card-header">
            <div class="data-title">${e}</div>
        </div>`,r||i){let e=document.createElement(`div`);e.classList.add(`flex`),a.querySelector(`.card-header`).appendChild(e),i&&(e.innerHTML+=`<button type="button" class="miniBtn btn icon-btn text-btn" >
                <svg class="icon text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7.757 12h8.486M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
</svg></button>`),r&&(e.innerHTML+=`<button type="button" class="closeBtn btn icon-btn text-btn" data-modal-target="close-data-modal">
                <svg class="icon text-gray-800" width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"
                        viewBox="0 0 24 24">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 9-6 6m0-6 6 6m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </button>`)}super(a),this.UItype=`Card`,this._config=Object.assign({},v,{cardSize:n,closable:r,minimize:i}),this.cardContainer=this._elem,this.title=e,this._cardsize=this._setCardSize(this._config.cardSize),this.minimize=!1,this._bindEvent()}_setCardSize(e){switch(e){case 2:return this.cardContainer.classList.add(`md:col-span-2`),`2-col`;case 3:return this.cardContainer.classList.add(`md:col-span-3`),`full-col`;default:return`1-col`}}_bindEvent(){let{minimize:e,closable:t}=this._config;e&&this.onevent(this.cardContainer.querySelector(`.miniBtn`),`click`,n.bind(this));function n(){this.minimize=!this.minimize,this.cardContainer.dataset.minimize=this.minimize?`mini`:`expand`;let e=this.minimize?`<svg class="icon text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 4h4m0 0v4m0-4-5 5M8 20H4m0 0v-4m0 4 5-5"/>
</svg>`:`<svg class="icon text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7.757 12h8.486M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
</svg>`;this.cardContainer.querySelector(`.miniBtn`).innerHTML=e}if(t){this.cardContainer.querySelector(`.closeBtn`).addEventListener(`click`,e.bind(this));function e(){h.modal({msgContent:`確定關閉此資料區塊? 關閉後須重新查詢`,placement:`center`,confirm:[`確定關閉`,()=>{this.cardContainer.remove()}],cancel:`取消`,backdropClasses:`bg-gray-800/50`},this.cardContainer.querySelector(`.closeBtn`))}}}},b=class extends y{constructor(e,t,n=v){super(e,typeof n==`number`?{cardSize:n}:n),this.UItype=`InfoCard`,this._infoStruct=new x(t),this.infoList=this._infoStruct.infos,this.blocks=[],this._contentBlock=document.createElement(`div`),this._init()}_createBlock(e){let t=document.createElement(`div`);if(t.classList.add(`row-block`),e.blockId&&(t.id=e.blockId),e.label){let n=document.createElement(`div`);if(e.blockclass&&n.classList.add(...e.blockclass),Array.isArray(e.label))e.label.forEach((t,r)=>{let i=document.createElement(`span`);if(i.textContent=t,i.classList.add(`card-label`),n.appendChild(i),e.value?.[r]){let t=document.createElement(`span`);t.textContent=e.value[r],e.valueId?.[r]&&(t.id=e.valueId[r]),n.appendChild(t)}});else{let t=document.createElement(`span`);if(t.textContent=e.label,t.classList.add(`card-label`),n.appendChild(t),e.value){let t=document.createElement(`span`);t.textContent=e.value,e.valueId&&(t.id=e.valueId),n.appendChild(t)}}e.customInner&&e.customInner.forEach(e=>{if(e instanceof HTMLElement)n.appendChild(e);else{let t=document.createElement(`div`);t.innerHTML=e,n.appendChild(t)}}),t.appendChild(n)}if(e.customInner&&!e.label&&e.customInner.forEach(n=>{if(n instanceof HTMLElement)e.blockclass&&n.classList.add(...e.blockclass),t.appendChild(n);else{let r=document.createElement(`div`);r.innerHTML=n,e.blockclass&&r.classList.add(...e.blockclass),t.appendChild(r)}}),e.btn){let n=document.createElement(`div`);n.classList.add(`card-buttons`),e.btngroupClass?n.classList.add(...e.btngroupClass.split(` `)):e.blockclass&&!e.label&&n.classList.add(...e.blockclass),e.btn.forEach(e=>{let t=document.createElement(`button`);t.classList.add(`btn`),t.textContent=e.text,e.class&&t.classList.add(...e.class),e.handler&&t.addEventListener(`click`,e.handler.bind(this)),e.id&&(t.id=e.id),n.appendChild(t)}),t.appendChild(n)}return t}_init(){this._contentBlock.className=`card-data-content`,this._render()}_render(){this.clearBlocks();let e=new Map;this.infoList.forEach(t=>{if(t._groupId)e.has(t._groupId)||e.set(t._groupId,[]),e.get(t._groupId).push(t);else{if(t._visible===!1)return;let e=this._createBlock(t);this.blocks.push(e),this._contentBlock.appendChild(e)}}),e.forEach((e,t)=>{let n=document.createElement(`div`);n.id=t,e.forEach(e=>{if(e._visible===!1)return;let t=this._createBlock(e);n.appendChild(t)}),this._contentBlock.appendChild(n),this.blocks.push(n)}),this.cardContainer.appendChild(this._contentBlock)}addBlocks(e,t={}){this._infoStruct.add(e,t),this.infoList=this._infoStruct.infos,this._render()}clearBlocks(){if(this._contentBlock.children){for(;this._contentBlock.firstChild;)this._contentBlock.firstChild.remove();this.blocks=[]}}deleteBlock(e){this._infoStruct.delete(e),this.infoList=this._infoStruct.infos,this._render()}toggleBlock(e){this._infoStruct.toggle(e),this.infoList=this._infoStruct.infos,this._render()}updateLabel(e,t){this._infoStruct.update(e,t),this.infoList=this._infoStruct.infos,this._render()}},x=class{constructor(e){this.infoProps=this._wrapInfos(e),this.rowNum=e.length,this.infos=this._createInfoRows(e),this.uuid=d()}_init(){this.infos=[];for(let e=0;e<this.rowNum;e++){let t={blockId:this.getInfoKeys(`blockId`)[e]||null,blockclass:this.getInfoKeys(`blockClass`)[e]||null,label:this.getInfoKeys(`label`)[e]||null,value:this.getInfoKeys(`value`)[e]||null,valueId:this.getInfoKeys(`valueId`)[e]||null,customInner:this.getInfoKeys(`customInner`)[e]||[],btn:Array.isArray(this.getInfoKeys(`btn`))?this.getInfoKeys(`btn`)[e]:this.getInfoKeys(`btn`),btngroupClass:this.getInfoKeys(`btngroupClass`)[e]};this.infos.push(t)}}_wrapInfos(e){return e.reduce((e,t)=>(e.blockId.push(t.blockId||``),e.label.push(t.label||``),e.blockClass.push(t.blockclass||``),e.value.push(t.value||``),e.valueId.push(t?.valueId||``),e.customInner.push(t.customInner?Array.isArray(t.customInner)?t.customInner:[t.customInner]:[]),e.btn.push(t.btn),e.btngroupClass.push(t.btngroupClass),e),{blockId:[],label:[],blockClass:[],value:[],valueId:[],customInner:[],btn:[],btngroupClass:[]})}getInfoKeys(e){return this.infoProps[e]}_createInfoRows(e){let t=this._wrapInfos(e);return e.map((e,n)=>({blockId:e.blockId||null,blockclass:t.blockClass[n]||null,label:t.label[n]||null,value:t.value[n]||null,valueId:t.valueId[n]||null,customInner:t.customInner[n]||[],btn:Array.isArray(t.btn)?t.btn[n]:t.btn,btngroupClass:t.btngroupClass[n]}))}add(e,{once:t=!1,id:n}={}){let r=this._createInfoRows(e);if(r.forEach(e=>e._groupId=n||null),t){if(!n){console.error(`once 模式需要提供 id`);return}this.infos=this.infos.filter(e=>e._groupId!==n)}this.infos.push(...r),this.infoProps=this._wrapInfos(this.infos),this.rowNum=this.infos.length}delete(e){let t=this.getInfoKeys(`label`).findIndex(t=>t.includes(e)),n=t>=0;if(!n&&(t=this.getInfoKeys(`blockId`).findIndex(t=>t===e),t<0))console.error(`沒有對應的block`);else if(n&&Array.isArray(this.getInfoKeys(`label`)[t])){let n=this.getInfoKeys(`label`),r=this.getInfoKeys(`value`),i=n[t].findIndex(t=>t.includes(e));n[t]=n[t].filter((e,t)=>t!==i),r[t]=Array.isArray(r[t])?r[t].filter((e,t)=>t!==i):r[t],n[t].length===1&&(n[t]=n[t].toString(),r[t]=r[t].toString()),this.infos[t].label=n[t],this.infos[t].value=r[t]}else{for(let e in this.infoProps)this.infoProps[e]=this.infoProps[e].filter((e,n)=>n!==t);--this.rowNum,this.infos=this.infos.filter((e,n)=>n!==t)}}clear(){this.infoProps={},this.rowNum=0,this.infos=[]}toggle(e){this.infos.forEach(t=>{let n=t._visible??!0;t._groupId===e&&(t._visible=!n)})}update(e,t,n){if(u(e,`string`)){let n=this.getInfoKeys(`label`),r=this.getInfoKeys(`value`),i=n.findIndex(t=>t.includes(e));if(i<0&&(i=this.getInfoKeys(`blockId`).findIndex(t=>t===e),i<0)){console.error(`沒有對應的block`);return}if(Array.isArray(n[i])){let a=n[i].findIndex(t=>t.includes(e));r[i][a]=t}else r[i]=t;this.infos[i].value=r[i]}else console.log(e,t,n)}}})))()}var C;function w(){return(w=e((()=>{S(),g(),C=({blockId:e,blockclass:t,label:n,value:r,customInner:i,title:a,cardSize:o,minimize:s,closable:c,btn:l,text:u,handler:d,btngroupClass:f,...p})=>{let m=new _(`ex_select`,[{value:1,text:`One`},{value:2,text:`Two`},{value:3,text:`Three`}]);function h(){alert(`查看更多 clicked!`)}let g=document.createElement(`div`);g.className=`grid grid-cols-3`,l=[{text:u,class:p.class||[],handler:d}];let v=[{blockId:e,blockclass:[...t||[]],label:[n,`price: `],value:[r,`$1,000`],customInner:i,btn:l,btngroupClass:f},{blockclass:[`mt-3`],label:`配合其他元件作為customInner :`,customInner:m.containerEl},{btn:[{text:`查看更多`,class:[`btn-primary`],handler:h}],btngroupClass:`mt-3`}],y=new b(a,v,{cardSize:o,minimize:s,closable:c});g.appendChild(y.cardContainer),y.updateLabel(n,`更新資料欄位內容A`);let x=crypto.randomUUID();return y.addBlocks([{blockId:`testa`,label:`統計範圍內(橘框虛線)建物資料數量：`,value:1,btn:[{text:`btn01`,class:[`btn-primary`]},{text:`btn01`,class:[`btn-primary`]}],btngroupClass:`a b c`},{blockId:`testb`,label:`平均屋齡：`,value:2,blockclass:[`test-class`]},{label:[`最大值`,`最小值`],value:[2,3]},{blockclass:[`flex`,`flex-col`,`tips-container`,`text-sm`],customInner:`<span>＊計算可能受到建築完成日未填寫影響，數據僅供參考</span><span>檢視屋齡分布可操作[交易安全]></span><a class="text-btn" href="#">[建物屋齡模擬]</a>`}],{once:!0,id:x}),y.updateLabel(`最大值`,10),g}})))()}function T(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(n,{isTemplate:!0,title:`How to use Cards`}),`
`,(0,D.jsx)(a,{}),`
`,(0,D.jsx)(t.p,{children:`適用 : 資訊面板的資料呈現`}),`
`,(0,D.jsx)(`div`,{className:`sb-unstyled alert-msg`,children:(0,D.jsxs)(`span`,{children:[`卡片元件的呈現方式可能會有多種變化，這邊僅先以基礎`,(0,D.jsx)(t.strong,{children:`資訊面板`}),`(InfoCard)作為示意說明`]})}),`
`,(0,D.jsx)(i,{}),`
`,(0,D.jsx)(t.h1,{id:`controls`,children:`Controls`}),`
`,(0,D.jsx)(t.p,{children:`卡片元件設定較為複雜，Controls區塊包含初始化時可設定的相關參數(title, cardSize, closable, minimize)及資料設定之參數細節(infoList)。`}),`
`,(0,D.jsx)(r,{}),`
`,(0,D.jsx)(t.hr,{}),`
`,(0,D.jsx)(t.h1,{id:`usage-api`,children:`Usage API`}),`
`,(0,D.jsxs)(t.p,{children:[`初始化 InfoCard 元件，帶入 `,(0,D.jsx)(t.code,{children:`title`}),`、`,(0,D.jsx)(t.code,{children:`infoList`}),`及`,(0,D.jsx)(t.code,{children:`config`}),`參數。`]}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-javascript`,children:`const card = new InfoCard(title, infoList, config);
container.appendChild(card.cardContainer); // 或 card.el
`})}),`
`,(0,D.jsxs)(t.blockquote,{children:[`
`,(0,D.jsx)(t.h3,{id:`parameters-參數設定`,children:`parameters 參數設定`}),`
`]}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(`span`,{className:`sb-unstyled font-black`,children:`title`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type str`,children:`string`}),`
`,(0,D.jsx)(t.p,{children:`傳入卡片面版的標題文字`}),`
`,(0,D.jsx)(`br`,{}),`
`]}),`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(`span`,{className:`sb-unstyled font-black`,children:`infoList`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type arr`,children:`array`}),`
`,(0,D.jsxs)(t.p,{children:[`各屬性的型別及說明可參考上方Controls區塊；每個`,(0,D.jsx)(t.code,{children:`{object}`}),`都是一個 row 區塊，排列組成完整資訊面板。`]}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-javascript`,children:`const infoList = [{
  blockId: "default",           //區塊指定id，也可以作為 deleteBlock/updateLabel 的查找依據
  blockclass: ["flex","gap-4"], //tailwindcss 樣式
  label: "",                    //資料標題文字(string | array)
  value: "",                    //資料內容(string | number | array)
  valueId: "",                  //value <span> 的 id(string | array)
  customInner: \`<div class="container"></div>\`, //HTML字串、HTMLElement，或兩者組成的陣列
  btn: [ //按鈕清單，每個{}視為一個btn資料
    {
      text:"",      //按鈕文字
      class:[],     //按鈕樣式(預設已經帶入.btn)
      handler:null, //click事件函式，this 綁定為 InfoCard instance
      id:"", //按鈕id
    }
  ],
  btngroupClass: "flex-col gap-[4px]",//按鈕群組樣式(以空白分隔的string)
}];
`})}),`
`,(0,D.jsx)(`br`,{}),`
`,(0,D.jsxs)(`div`,{className:`sb-unstyled note-msg`,children:[(0,D.jsx)(`span`,{children:`label 及 value 屬性傳入型別說明`}),(0,D.jsxs)(`p`,{children:[`原則上一個`,(0,D.jsx)(t.code,{children:`{}`}),`內的屬性會視為同一欄(row)，如果要在同一個row顯示多組資料，可以在`,(0,D.jsx)(t.code,{children:`label`}),`及`,(0,D.jsx)(t.code,{children:`value`}),`屬性帶入array型別的資料。(但上方control處先以單一資料呈現操作)`]}),(0,D.jsxs)(`p`,{children:[`需要注意的是，如果`,(0,D.jsx)(t.code,{children:`label`}),`傳入一陣列，那`,(0,D.jsx)(t.code,{children:`value`}),`也需要傳入陣列，如果對應資料尚未知，可以先放入`,(0,D.jsx)(t.code,{children:`" "`}),`作為替代；然而如果沒有帶入`,(0,D.jsx)(t.code,{children:`value`}),`，但是有`,(0,D.jsx)(t.code,{children:`customInner`}),`，則預設會直接把 label & customInner 視為同一組。`]}),(0,D.jsx)(`br`,{}),(0,D.jsx)(`div`,{className:`examples`,children:(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(`span`,{className:`sb-unstyled examples-title`,children:`label:"A", value:"B"`}),`
`]}),`
`]})}),(0,D.jsx)(`div`,{className:`examples`,children:(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(`span`,{className:`sb-unstyled examples-title`,children:`label:["A", "B"], value:["a", "b"]`}),`
`]}),`
`]})}),(0,D.jsx)(`div`,{className:`examples`,children:(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(`span`,{className:`sb-unstyled examples-title`,children:`label:["A", "B"], value:["a", " "]`}),`
`]}),`
`]})}),(0,D.jsx)(`div`,{className:`examples`,children:(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsxs)(`span`,{className:`sb-unstyled examples-title`,children:[`label:"A", customInner:`,(0,D.jsx)(t.code,{children:`<div></div>`})]}),`
`]}),`
`]})})]}),`
`,(0,D.jsx)(`br`,{}),`
`]}),`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(`span`,{className:`sb-unstyled font-black`,children:`config`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type`,children:`object`}),`
`,(0,D.jsx)(`span`,{children:` | `}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type num`,children:`number`}),`
`,(0,D.jsxs)(t.p,{children:[`卡片設定；如果直接傳入數字，視為 `,(0,D.jsx)(t.code,{children:`cardSize`}),`。`]}),`
`,(0,D.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,D.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,D.jsx)(`thead`,{children:(0,D.jsxs)(`tr`,{className:`text-center`,children:[(0,D.jsx)(`td`,{children:`option`}),(0,D.jsx)(`td`,{children:`default`}),(0,D.jsx)(`td`,{children:`type`}),(0,D.jsx)(`td`,{children:`descriptions`})]})}),(0,D.jsxs)(`tbody`,{children:[(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`cardSize`}),(0,D.jsx)(`td`,{children:`1`}),(0,D.jsx)(`td`,{children:`number`}),(0,D.jsxs)(`td`,{children:[`卡片尺寸，1(最小)、2(`,(0,D.jsx)(t.code,{children:`md:col-span-2`}),`)、3(`,(0,D.jsx)(t.code,{children:`md:col-span-3`}),`，全滿)`]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`closable`}),(0,D.jsx)(`td`,{children:`true`}),(0,D.jsx)(`td`,{children:`boolean`}),(0,D.jsx)(`td`,{children:`是否顯示關閉按鈕；點擊後跳出確認視窗，確認後移除卡片`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`minimize`}),(0,D.jsx)(`td`,{children:`true`}),(0,D.jsx)(`td`,{children:`boolean`}),(0,D.jsxs)(`td`,{children:[`是否顯示縮小按鈕；點擊切換 `,(0,D.jsx)(t.code,{children:`data-minimize="mini" | "expand"`})]})]})]})]})}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-javascript`,children:`new BasicInfoCard(title, infoList, { cardSize: 2, closable: false });
new BasicInfoCard(title, infoList, 3); // 等同 { cardSize: 3 }
`})}),`
`]}),`
`]}),`
`,(0,D.jsx)(`br`,{}),`
`,(0,D.jsxs)(t.blockquote,{children:[`
`,(0,D.jsx)(t.h3,{id:`properties-內部屬性`,children:`properties 內部屬性`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type readonly`,children:`Read-only`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled`,children:`可以操作的屬性皆須使用methods來更改`}),`
`]}),`
`,(0,D.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,D.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,D.jsx)(`thead`,{children:(0,D.jsxs)(`tr`,{className:`text-center`,children:[(0,D.jsx)(`td`,{children:`property`}),(0,D.jsx)(`td`,{children:`default`}),(0,D.jsx)(`td`,{children:`type`}),(0,D.jsx)(`td`,{children:`descriptions`}),(0,D.jsx)(`td`,{children:`inherit`})]})}),(0,D.jsxs)(`tbody`,{children:[(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`UItype`}),(0,D.jsx)(`td`,{children:`InfoCard`}),(0,D.jsx)(`td`,{children:`string`}),(0,D.jsx)(`td`,{children:`元件名稱`}),(0,D.jsxs)(`td`,{children:[(0,D.jsx)(t.code,{children:`BaseComponent`}),` 類別`]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`cardContainer`}),(0,D.jsx)(`td`,{children:(0,D.jsx)(t.code,{children:`<div class="card">`})}),(0,D.jsx)(`td`,{children:`HTMLElement`}),(0,D.jsxs)(`td`,{children:[`卡片根節點（與 `,(0,D.jsx)(t.code,{children:`.el`}),` 相同）`]}),(0,D.jsxs)(`td`,{children:[(0,D.jsx)(t.code,{children:`Card`}),` 類別`]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`title`}),(0,D.jsx)(`td`,{children:`-`}),(0,D.jsx)(`td`,{children:`string`}),(0,D.jsx)(`td`,{children:`卡片標題(Header)`}),(0,D.jsxs)(`td`,{children:[(0,D.jsx)(t.code,{children:`Card`}),` 類別`]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`minimize`}),(0,D.jsx)(`td`,{children:`false`}),(0,D.jsx)(`td`,{children:`boolean`}),(0,D.jsx)(`td`,{children:`目前是否為縮小狀態`}),(0,D.jsxs)(`td`,{children:[(0,D.jsx)(t.code,{children:`Card`}),` 類別`]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`_config`}),(0,D.jsx)(`td`,{children:`-`}),(0,D.jsx)(`td`,{children:`object`}),(0,D.jsxs)(`td`,{children:[`合併預設值後的 `,(0,D.jsx)(t.code,{children:`{ cardSize, closable, minimize }`})]}),(0,D.jsxs)(`td`,{children:[(0,D.jsx)(t.code,{children:`Card`}),` 類別`]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`blocks`}),(0,D.jsx)(`td`,{children:`[]`}),(0,D.jsx)(`td`,{children:`array`}),(0,D.jsx)(`td`,{children:`記錄此卡片內所有已渲染的區塊節點`}),(0,D.jsx)(`td`,{})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`infoList`}),(0,D.jsx)(`td`,{children:`[]`}),(0,D.jsx)(`td`,{children:`array`}),(0,D.jsxs)(`td`,{children:[`整理後的各區塊資料（等同 `,(0,D.jsx)(t.code,{children:`_infoStruct.infos`}),`）`]}),(0,D.jsx)(`td`,{})]})]})]})}),`
`,(0,D.jsx)(`br`,{}),`
`,(0,D.jsxs)(t.blockquote,{children:[`
`,(0,D.jsx)(t.h3,{id:`methods-方法`,children:`methods 方法`}),`
`,(0,D.jsx)(t.p,{children:`提供外部控制方法調整內部屬性值`}),`
`]}),`
`,(0,D.jsx)(`p`,{className:`sb-unstyled font-bold text-yellow-500`,children:`Quick reference`}),`
`,(0,D.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,D.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,D.jsx)(`thead`,{children:(0,D.jsxs)(`tr`,{className:`text-center`,children:[(0,D.jsx)(`td`,{children:`methods`}),(0,D.jsx)(`td`,{children:`descriptions`})]})}),(0,D.jsxs)(`tbody`,{children:[(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{children:(0,D.jsx)(t.code,{children:`.addBlocks(addInfo, options = {})`})}),(0,D.jsx)(`td`,{children:`新增項目or欄位`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{children:(0,D.jsx)(t.code,{children:`.clearBlocks()`})}),(0,D.jsx)(`td`,{children:`清空畫面上的區塊（資料保留）`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{children:(0,D.jsx)(t.code,{children:`.deleteBlock(labelOrBlockId)`})}),(0,D.jsx)(`td`,{children:`刪除單一欄位UI&對應資料`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{children:(0,D.jsx)(t.code,{children:`.toggleBlock(groupId)`})}),(0,D.jsx)(`td`,{children:`切換群組區塊顯示/隱藏`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{children:(0,D.jsx)(t.code,{children:`.updateLabel(labelOrBlockId, updateValue)`})}),(0,D.jsx)(`td`,{children:`替換指定欄位的值`})]})]})]})}),`
`,(0,D.jsxs)(t.p,{children:[`以下範例中的 `,(0,D.jsx)(t.code,{children:`card`}),` 皆為 `,(0,D.jsx)(t.code,{children:`new BasicInfoCard(...)`}),` 建立的 instance。`]}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled methods`,children:`.addBlocks(addInfo, options)`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.strong,{children:`Parameters`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsxs)(t.p,{children:[(0,D.jsx)(`span`,{className:`sb-unstyled font-black`,children:`addInfo`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type arr`,children:`array`}),`
要加入的資訊區塊設定，格式等同 `,(0,D.jsx)(t.code,{children:`infoList`})]}),`
`]}),`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(`span`,{className:`sb-unstyled font-black`,children:`options`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type`,children:`object`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.strong,{children:(0,D.jsx)(t.code,{children:`once`})}),` 預設 `,(0,D.jsx)(t.code,{children:`false`}),`。設為 `,(0,D.jsx)(t.code,{children:`true`}),` 時，會先移除同一個 `,(0,D.jsx)(t.code,{children:`id`}),` 的舊區塊再加入，用來「替換」而不是累加`]}),`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.strong,{children:(0,D.jsx)(t.code,{children:`id`})}),` 群組 id（會記錄為各 row 的 `,(0,D.jsx)(t.code,{children:`_groupId`}),`）；`,(0,D.jsx)(t.code,{children:`once: true`}),` 時必填，也可用於 `,(0,D.jsx)(t.code,{children:`.toggleBlock()`})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-javascript`,children:`card.addBlocks(buildno, { once: true, id: "buildno_1" });
`})}),`
`,(0,D.jsx)(`br`,{}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled methods`,children:`.clearBlocks()`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.strong,{children:`清空畫面上的區塊節點，資料仍留存`}),`（之後呼叫其他方法時會依資料重新渲染）`]}),`
`]}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-javascript`,children:`card.clearBlocks();
`})}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled methods`,children:`.deleteBlock(labelOrBlockId)`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.strong,{children:`Parameters`}),`
傳入欄位的 label 文字（部分符合即可）或 `,(0,D.jsx)(t.code,{children:`blockId`}),`，刪除對應欄位的UI&資料`,`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`該欄位的 `,(0,D.jsx)(t.code,{children:`label`}),` 為陣列時，只會刪除陣列中符合的那一組 label/value`]}),`
`,(0,D.jsxs)(t.li,{children:[`找不到 label 時才會用 `,(0,D.jsx)(t.code,{children:`blockId`}),` 比對（完全相同），並刪除整個欄位`]}),`
`]}),`
`]}),`
`]}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-javascript`,children:`card.deleteBlock("資料欄位A");
card.deleteBlock("testa"); // blockId
`})}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled methods`,children:`.toggleBlock(groupId)`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.strong,{children:`Parameters`}),`
切換同一個群組（`,(0,D.jsx)(t.code,{children:`addBlocks`}),` 時給定的 `,(0,D.jsx)(t.code,{children:`id`}),`）的顯示/隱藏，可重複呼叫切換（有點類似tab）`]}),`
`]}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-javascript`,children:`card.toggleBlock("buildno_1"); // 隱藏
card.toggleBlock("buildno_1"); // 再次顯示
`})}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled methods`,children:`.updateLabel(labelOrBlockId, updateValue)`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.strong,{children:`Parameters`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsxs)(t.p,{children:[(0,D.jsx)(`span`,{className:`sb-unstyled font-black`,children:`labelOrBlockId`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type str`,children:`string`}),`
指定的`,(0,D.jsx)(t.code,{children:`label`}),`文字（部分符合即可），找不到時改用 `,(0,D.jsx)(t.code,{children:`blockId`}),` 比對`]}),`
`]}),`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsxs)(t.p,{children:[(0,D.jsx)(`span`,{className:`sb-unstyled font-black`,children:`updateValue`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type str`,children:`string`}),`
要替換的新value`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,D.jsxs)(t.p,{children:[`傳入一個指定的`,(0,D.jsx)(t.code,{children:`label`}),`文字，會去替換掉對應的`,(0,D.jsx)(t.code,{children:`value`}),`；label 為陣列時只替換對應的那一項`]}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-javascript`,children:`card.updateLabel("資料欄位A","更新A");
`})}),`
`,(0,D.jsx)(t.hr,{}),`
`,(0,D.jsx)(t.h1,{id:`inherits`,children:`Inherits`}),`
`,(0,D.jsxs)(`div`,{className:`sb-unstyled alert-msg`,children:[`做為`,(0,D.jsx)(t.code,{children:`Card`}),`類別的子類別之一，繼承其相關屬性；但資料部分則涉及 `,(0,D.jsx)(t.code,{children:`Info`}),` 類別，詳細請見個別說明。`]}),`
`,(0,D.jsxs)(t.blockquote,{children:[`
`,(0,D.jsx)(t.h3,{id:`card-類別`,children:`Card 類別`}),`
`]}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-javascript`,children:`new Card(title, config = {});
`})}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(t.h4,{id:`parameters-參數設定-1`,children:`parameters 參數設定`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsxs)(t.p,{children:[(0,D.jsx)(`span`,{className:`sb-unstyled font-black`,children:`title`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type str`,children:`string`}),`
卡片標題名稱(Header部分)`]}),`
`]}),`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(`span`,{className:`sb-unstyled font-black`,children:`config`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type`,children:`object`}),`
`,(0,D.jsxs)(t.p,{children:[(0,D.jsx)(t.code,{children:`{ cardSize, closable, minimize }`}),`，說明同上方 config 表格`]}),`
`]}),`
`]}),`
`,(0,D.jsx)(`br`,{}),`
`]}),`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(t.h4,{id:`properties-內部屬性-1`,children:`properties 內部屬性`}),`
`,(0,D.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,D.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,D.jsx)(`thead`,{children:(0,D.jsxs)(`tr`,{className:`text-center`,children:[(0,D.jsx)(`td`,{children:`property`}),(0,D.jsx)(`td`,{children:`default`}),(0,D.jsx)(`td`,{children:`type`}),(0,D.jsx)(`td`,{children:`descriptions`})]})}),(0,D.jsxs)(`tbody`,{children:[(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`UItype`}),(0,D.jsx)(`td`,{children:`Card`}),(0,D.jsx)(`td`,{children:`string`}),(0,D.jsx)(`td`,{children:`元件名稱`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`cardContainer`}),(0,D.jsx)(`td`,{children:(0,D.jsx)(t.code,{children:`<div class="card">`})}),(0,D.jsx)(`td`,{children:`HTMLElement`}),(0,D.jsx)(`td`,{children:`卡片元素節點`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`title`}),(0,D.jsx)(`td`,{children:`-`}),(0,D.jsx)(`td`,{children:`string`}),(0,D.jsx)(`td`,{children:`卡片標題(Header)`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`minimize`}),(0,D.jsx)(`td`,{children:`false`}),(0,D.jsx)(`td`,{children:`boolean`}),(0,D.jsx)(`td`,{children:`是否為縮小狀態`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`_config`}),(0,D.jsx)(`td`,{children:`-`}),(0,D.jsx)(`td`,{children:`object`}),(0,D.jsx)(`td`,{children:`合併預設值後的設定`})]})]})]})}),`
`]}),`
`]}),`
`,(0,D.jsx)(`br`,{}),`
`,(0,D.jsxs)(t.blockquote,{children:[`
`,(0,D.jsx)(t.h3,{id:`info-類別`,children:`Info 類別`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled alert-msg`,children:`負責整併card資料欄位(不會直接操作到!)`}),`
`]}),`
`,(0,D.jsx)(t.pre,{children:(0,D.jsx)(t.code,{className:`language-javascript`,children:`  card._infoStruct = new Info(infoArray);
  //此處的_infoStruct屬性禁止外部取用!
`})}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(t.h4,{id:`parameters-參數設定-2`,children:`parameters 參數設定`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(`span`,{className:`sb-unstyled font-black`,children:`infoArray`}),`
`,(0,D.jsx)(`span`,{className:`sb-unstyled data-type arr`,children:`array`}),`
`,(0,D.jsx)(t.code,{children:`BasicInfoCard`}),`傳入的資料設定陣列(infoList)`]}),`
`]}),`
`,(0,D.jsx)(`br`,{}),`
`]}),`
`,(0,D.jsxs)(t.li,{children:[`
`,(0,D.jsx)(t.h4,{id:`properties-內部屬性-2`,children:`properties 內部屬性`}),`
`,(0,D.jsx)(`div`,{className:`sb-unstyled table-container overflow-hidden`,children:(0,D.jsxs)(`table`,{className:`sb-unstyled table-content`,children:[(0,D.jsx)(`thead`,{children:(0,D.jsxs)(`tr`,{className:`text-center`,children:[(0,D.jsx)(`td`,{children:`property`}),(0,D.jsx)(`td`,{children:`default`}),(0,D.jsx)(`td`,{children:`type`}),(0,D.jsx)(`td`,{children:`descriptions`})]})}),(0,D.jsxs)(`tbody`,{children:[(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`infoProps`}),(0,D.jsx)(`td`,{children:`-`}),(0,D.jsx)(`td`,{children:`object`}),(0,D.jsxs)(`td`,{children:[`依屬性分組的資料（`,(0,D.jsx)(t.code,{children:`{ blockId: [], label: [], value: [], ... }`}),`），用來查找欄位`]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`rowNum`}),(0,D.jsx)(`td`,{children:`0`}),(0,D.jsx)(`td`,{children:`number`}),(0,D.jsx)(`td`,{children:`紀錄資料區塊數量`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`infos`}),(0,D.jsx)(`td`,{children:`[]`}),(0,D.jsx)(`td`,{children:`array`}),(0,D.jsxs)(`td`,{children:[`儲存整理後的各區塊資料物件（含 `,(0,D.jsx)(t.code,{children:`_groupId`}),`、`,(0,D.jsx)(t.code,{children:`_visible`}),`）`]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-bold`,children:`uuid`}),(0,D.jsx)(`td`,{children:`-`}),(0,D.jsx)(`td`,{children:`string`}),(0,D.jsx)(`td`,{children:`此資料結構的唯一識別碼`})]})]})]})}),`
`]}),`
`]})]})}function E(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,D.jsx)(t,{...e,children:(0,D.jsx)(T,{...e})}):T(e)}var D;function O(){return(O=e((()=>{D=o(),c(),t()})))()}var k,A,j,M,N;function P(){return(P=e((()=>{w(),O(),{fn:k,expect:A}=__STORYBOOK_MODULE_TEST__,j={title:`Components/Infocards`,tags:[`autodocs`],parameters:{docs:{source:{format:!0,language:`html`},page:E}},render:({...e})=>C({...e}),argTypes:{cardSize:{control:`select`,options:[1,2,3],description:`卡片尺寸大小`,table:{category:`parameters`,subcategory:`Inherits Card 類別`,defaultValue:{summary:`1`},type:{summary:`number`}}},minimize:{control:`boolean`,description:`縮小功能`,table:{category:`parameters`,subcategory:`Inherits Card 類別`,defaultValue:{summary:`true`},type:{summary:`boolean`}}},closable:{control:`boolean`,description:`關閉功能`,table:{category:`parameters`,subcategory:`Inherits Card 類別`,defaultValue:{summary:`true`},type:{summary:`boolean`}}},infoList:{control:!1,description:"資料欄位設定陣列，每個 `{}` 為一個 row 區塊；各欄位說明見下方 infoList properties（此範例以下方各欄位 controls 組成第一個區塊）",table:{category:`parameters`,type:{summary:`array`}}},title:{control:`text`,description:`卡片標題文字`,table:{category:`parameters`,subcategory:`Inherits Card 類別`,type:{summary:`string`}}},blockId:{control:`text`,description:`區塊指定id`,table:{category:`infoList poperties`,type:{summary:`string`}}},blockclass:{control:`object`,description:`區塊classes`,table:{category:`infoList poperties`,type:{summary:`array`}}},label:{control:`text`,description:`資料標題；傳入陣列可在同一 row 顯示多組（需搭配 value 陣列）`,table:{category:`infoList poperties`,type:{summary:`string | array`}}},value:{control:`text`,description:`資料內容（與 label 對應）`,table:{category:`infoList poperties`,type:{summary:`string | number | array`}}},customInner:{control:`text`,description:`自訂內容：HTML 字串（以 innerHTML 寫入，請勿放入未經處理的使用者輸入）、HTMLElement，或兩者組成的陣列`,table:{category:`infoList poperties`,type:{summary:`string | HTMLElement | array`}}},btn:{control:!1,description:"按鈕設定陣列 `[{ text, class, handler, id }]`（此範例以下方 btn 分類的 controls 組成一個按鈕）",table:{readonly:!0,category:`infoList poperties`,type:{summary:`array`}}},text:{control:{type:`text`},if:{arg:`btn`,exists:!0},description:`按鈕文字`,table:{category:`infoList poperties`,subcategory:`btn`,type:{summary:`string`}}},class:{control:`object`,if:{arg:`btn`,exists:!0},description:"按鈕 classes 陣列（預設已帶入 `.btn`）",table:{category:`infoList poperties`,subcategory:`btn`,type:{summary:`array`}}},handler:{control:!1,if:{arg:`btn`,exists:!0},description:"按鈕 click 事件函式，`this` 會綁定為 BasicInfoCard instance",table:{category:`infoList poperties`,subcategory:`btn`,defaultValue:{summary:`null`},type:{summary:`function`}}},id:{control:!1,if:{arg:`btn`,exists:!0},description:`按鈕 id`,table:{category:`infoList poperties`,subcategory:`btn`,type:{summary:`string`}}},btngroupClass:{control:`text`,description:`按鈕群組樣式，以空白分隔的字串（沒有設定時，若該區塊沒有 label 則沿用 blockclass）`,table:{category:`infoList poperties`,subcategory:`btn`,defaultValue:{summary:`null`},type:{summary:`string`}}}},args:{title:`測試面板`,cardSize:1,closable:!0,minimize:!0,blockclass:[],label:`資料欄位A`,value:`資料A`,handler:k()}},M={args:{blockId:`testing`,blockclass:[`gap-3`],label:`資料欄位A: `,value:`資料內容A`,customInner:`<div class="border-2 border-gray-400 rounded-sm p-2">自訂義區塊</div>`,title:`測試面板`,cardSize:1,closable:!0,minimize:!0,btn:[],text:`開始查詢`,class:[`btn-secondary`],btngroupClass:`flex flex-nowrap ml-2`},play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`開始查詢`})),await A(e.handler).toHaveBeenCalled()}},N=[`defaultInfocard`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    blockId: "testing",
    blockclass: ["gap-3"],
    label: "資料欄位A: ",
    value: "資料內容A",
    customInner: \`<div class="border-2 border-gray-400 rounded-sm p-2">自訂義區塊</div>\`,
    title: "測試面板",
    //文字
    cardSize: 1,
    closable: true,
    minimize: true,
    btn: [],
    text: "開始查詢",
    class: ["btn-secondary"],
    btngroupClass: "flex flex-nowrap ml-2"
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "開始查詢"
    }));
    await expect(args.handler).toHaveBeenCalled();
  }
}`,...M.parameters?.docs?.source}}}})))()}P();export{N as __namedExportsOrder,j as default,M as defaultInfocard};