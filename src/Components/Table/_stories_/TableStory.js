import { Table } from "../Table";
import "../Table.css";
import "../../Pagination/Pagination.css";
import "../../Checkbox/Checkbox.css";
import "../../Select/Select.css";

const API_URL =
  "https://www.ris.gov.tw/rs-opendata/api/v1/datastore/ODRP032/106";

//移除未設定的 args，避免以 undefined 覆蓋元件預設值
const omitUndefined = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

export const createTable = ({
  id,
  name,
  limits,
  selection,
  cols,
  tools,
  groupTool,
  exportsTool,
  printTool,
  searchTool,
  theme,
  classes,
  controlPage,
  emptyText,
}) => {
  let parent = document.createElement("div");
  parent.className = "mx-auto grid place-items-center";
  let trigger = document.createElement("button");
  trigger.className = "btn btn-secondary mb-3";
  trigger.textContent = "create Table";
  let clear = document.createElement("button");
  clear.className = "btn btn-danger outline-btn mb-3";
  clear.textContent = "searchInFilter('女')";

  let tableTarget = document.createElement("div");
  tableTarget.className = "table-test-target";

  parent.appendChild(trigger);
  parent.appendChild(tableTarget);
  parent.appendChild(clear);

  //依各工具開關組成 tools 陣列；tools 關閉時傳 false
  const toolFeature = [
    groupTool && "group",
    exportsTool && "exports",
    printTool && "print",
    searchTool && "search",
  ].filter(Boolean);

  let initOptions = omitUndefined({
    id: id, //tableId
    name: name, //自定義table名稱
    limits: limits, //單頁顯示筆數限制
    container: tableTarget, //container容器(直接傳入節點，避免 docs 頁有多個同名容器)
    cols: cols, //欄位設定
    tools: tools ? toolFeature : false, //工具列
    selection: selection, //勾選列(目前僅支援 checkbox)
    theme: theme,
    classes: classes, //自定義class
    controlPage: controlPage,
    emptyText: emptyText,
  });

  //測試資料來源(外部 API)
  const dataPromise = fetch(API_URL)
    .then((res) => res.json())
    .then((res) => res.responseData)
    .catch((err) => {
      console.error("取得測試資料失敗:", err);
      return [];
    });

  let table_instance = null;
  trigger.addEventListener("click", async () => {
    const originData = await dataPromise;
    //重新建立前先清空，避免重複產生多個表格
    tableTarget.replaceChildren();
    //cols 會在建構時被改寫，每次都傳入新的複本
    table_instance = new Table(
      { ...initOptions, cols: cols?.map((col) => ({ ...col })) },
      originData
    );
    table_instance.setSelected(5);
  });

  clear.addEventListener("click", () => {
    table_instance?.searchInFilter("女");
  });

  return parent;
};
