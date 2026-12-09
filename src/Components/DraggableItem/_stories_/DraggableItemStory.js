import { DraggableItem } from "../DraggableItem";
import "../DraggableItem.css";

//移除未設定的 args，避免以 undefined 覆蓋元件預設值
const omitUndefined = (obj) =>
    Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

//示意資料：getDataMap(排序key) 會回傳此物件「對應位置的 key 名稱」
export const exampleData = { userId: 1, id: 1, title: "delectus aut autem", completed: false };

export const createDraggableItem = ({
    group,
    name,
    pull,
    put,
    dataIdAttr = "data-drag",
    data,
    direction,
    sort,
    delay,
    animation,
    easing,
    filter,
    ghostClass,
    chosenClass,
    dragClass,
    onEnd,
}) => {
    let parent = document.createElement("div");
    parent.className = "mx-auto flex gap-5";

    let firstDiv = document.createElement("div");
    let secondDiv = document.createElement("div");
    let resultDiv = document.createElement("div");
    const resultDrag = document.createElement("span");
    const resultData = document.createElement("span");
    const dragRow = document.createElement("div");
    const dataRow = document.createElement("div");
    dragRow.append("第一個項目的排序key：", resultDrag);
    dataRow.append("getDataMap(排序key)：", resultData);
    resultDiv.append(dragRow, dataRow);

    firstDiv.className = 'draggable-group flex-col gap-2 p-3 border border-primary-500 rounded-sm';
    secondDiv.className = 'draggable-group flex-col gap-2 p-3 border border-secondary-500 rounded-sm';

    //pull/put 需要以 group 物件 { name, pull, put } 傳入
    const groupOption = name || pull !== undefined || put !== undefined
        ? omitUndefined({ name: name || group, pull, put })
        : group;

    let initConfig = omitUndefined({
        group: groupOption,
        dataIdAttr,
        data,
        sort,
        filter,
        ghostClass,
        chosenClass,
        dragClass,
        delay,
        animation,
        easing,
        direction,
        //事件 callback 內的 this 為 DraggableItem instance
        onEnd: function (evt) {
            const firstKey = this.getSortingIndex(0);
            resultDrag.textContent = firstKey;
            resultData.textContent = this.getDataMap(firstKey);
            onEnd?.(evt);
        },
    });

    const attrName = dataIdAttr.replace(/^data-/, "");
    for (let i = 0; i < 4; i++) {
        const firstItem = document.createElement("div");
        const secondItem = document.createElement("div");

        firstItem.textContent = `item ${i}`;
        firstItem.className = 'draggable-item';
        firstItem.dataset[attrName] = i;

        secondItem.textContent = i === 3 ? `item ${i}（filter 不可拖曳）` : `item ${i}`;
        secondItem.className = i === 3 ? 'draggable-item ignore-dragging' : 'draggable-item';
        secondItem.dataset[attrName] = i;

        firstDiv.appendChild(firstItem);
        secondDiv.appendChild(secondItem);
    }
    new DraggableItem(firstDiv, initConfig);
    new DraggableItem(secondDiv, initConfig);

    parent.appendChild(firstDiv);
    parent.appendChild(secondDiv);
    parent.appendChild(resultDiv);

    return parent;
};
