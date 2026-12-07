
export function defineContainer(container, type = null) {
    //如果是直接傳入DOM節點
    if (container instanceof HTMLElement) return checkNodeName(container, type);

    //如果傳入的container是selector str
    let validElem = document.querySelector(container) || document.getElementById(container);

    if (validElem) return checkNodeName(container, type);

    return document.createElement("div");

    function checkNodeName(elem, nodeType) {
        if (elem.nodeName !== nodeType.toUpperCase()) {
            let container = document.createElement(nodeType);
            container.appendChild(elem);
            return container;
        }
        return elem;
    };
}

/**
 * 判斷變數型別用
 * @param {*} variable 
 * @param {string} type 
 * @returns boolean
 */
const DATA_TYPES_FLAGS = {
    STRING: '[object String]',
    ARRAY: '[object Array]',
    OBJECT: '[object Object]',
    FUNC: '[object Function]',
    NUM: '[object Number]',
    UNDEFINED: '[object Undefined]',
    NULL: '[object Null]',
    SYMBOL: '[object Symbol]',
    DATE: '[object Date]',
    BOOLEAN: '[object Boolean]',
};
export function defineTypeof(variable, type) {
    const type_flag = type.toUpperCase() in DATA_TYPES_FLAGS ? DATA_TYPES_FLAGS[type.toUpperCase()] : null;
    return Object.prototype.toString.call(variable) === type_flag;
}

/**
 * 綜合排序
 * @param {string} key 指定排序的key
 * @param {string} sortRule 升序/降序/無排序
 */
function defaultCompare(a, b) {
    const va = Number(a);
    const vb = Number(b);
    // num|num
    if (!isNaN(va) && !isNaN(vb)) return va - vb;

    // !num|!num
    if (isNaN(va) && isNaN(vb)) return a.toLowerCase() > b.toLowerCase() ? 1 : -1;
    return 0;

}
export function dataSorter({ key, rule, data }) {
    const isDesc = rule === 'none' ? 0 : rule === 'descending' ? -1 : 1;
    const clone = data ? JSON.parse(JSON.stringify(data)) : [];

    clone.sort(function comparator(a, b) {
        const result = defaultCompare(a.data[key], b.data[key]);
        if (result !== 0) return result * isDesc;
        return result;
    });
    return clone;
};

/**
 * clamp 檢視數值是否在目標區間
 * @param {value} - number
 * @param {min} - number
 * @param {max} - number
 */
export function clamp(value, min = 0, max = 1) {
    value = Number(value);
    if (!Number.isFinite(value)) return min;
    return Math.min(max, Math.max(min, value));
}

/**
 * checkDevice 判斷裝置尺寸
 */

function checkDevice() {
    const device = navigator.userAgent;
    const size = window.matchMedia("(max-width: 768px)").matches ? "mobile" : "desktop";

    return { device, size };
}

/**
 * Debounce 節流
 * 一定時間內控制觸發次數
 */
export function debounce(callback, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}

/**
 * 隨機生成一組UUID
 * @returns 
 */
export function setUUID() {
    return crypto.randomUUID();
}

/**
 * 比較物件內容是否完全相等
 * @param {*} objA 
 * @param {*} objB 
 */
export function ObjectWithsameVal(objA, objB) {

}
/**
 * 定位浮動元素，自動偵測視窗邊界並翻轉方向
 * 手機版（< 768px）直接置中於螢幕
 * @param {HTMLElement} floatElem - 要定位的浮動元素（需為 position:fixed）
 * @param {HTMLElement} anchor - 觸發的錨點元素
 */
export function positionFloat(floatElem, anchor) {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    if (isMobile) {
        // 手機版：一次性設定，top/left 用百分比置中
        floatElem.style.top = '50%';
        floatElem.style.left = '50%';
        floatElem.style.transform = 'translate(-50%, -50%)';
        return;
    }

    const anchorRect = anchor.getBoundingClientRect();
    const fw = floatElem.offsetWidth;
    const fh = floatElem.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gap = 8;

    // 預設：anchor 下方，左對齊
    let x = anchorRect.left;
    let y = anchorRect.bottom + gap;

    // 超出右邊界 → 靠右對齊 anchor
    if (x + fw > vw) x = anchorRect.right - fw;

    // 超出下邊界 → anchor 上方
    if (y + fh > vh) y = anchorRect.top - fh - gap;

    // 桌機版：只改 transform，不碰 top/left，避免 layout reflow
    floatElem.style.top = '0';
    floatElem.style.left = '0';
    floatElem.style.transform = `translate(${x}px, ${y}px)`;
}

/**
 * 點擊指定元素外部時觸發 callback
 * @param {HTMLElement} target - 監聽範圍的目標元素
 * @param {Function} callback - 點擊外部時執行的callback
 * @returns {Function} - 呼叫後可移除此監聽器
 */
export function onClickOutside(target, callback) {
    function handler(e) {
        if (!target.contains(e.target)) {
            callback(e);
        }
    }
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
}



/**
 * shared object
 * 包裝共用函式，方便未來import元件模組
 */
export const tools = {
    checkDevice: checkDevice,
    clamp: clamp,
    defineTypeof: defineTypeof,
    dataSorter: dataSorter,
    debounce: debounce,
    
};