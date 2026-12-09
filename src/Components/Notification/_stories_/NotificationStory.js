import { Notification } from "../Notification";
import "../Notification.css";

//移除未設定的 args，避免以 undefined 覆蓋元件預設值
const omitUndefined = (obj) =>
    Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

export const createNotification = ({ type, area, theme, maxWidth, msgContent, icon, customContent, msgTitle, classes, placement, confirm, cancel, btnList, handler, backdrop, backdropClasses, closable, triggerType, offset, countdown, style }) => {
    let parent = document.createElement("div");
    parent.className = "mx-auto grid place-items-center";
    let trigger = document.createElement("button");
    trigger.className = "btn btn-primary";
    trigger.textContent = "Show Notification";

    parent.appendChild(trigger);

    let initOptions = {
        type: type,                    //toast 需帶 type:"toast" 才不會出現確認/取消按鈕
        theme: theme,
        maxWidth: maxWidth,
        icon: icon,
        area: area,                    //尺寸
        msgContent: msgContent,        //主要文字內容
        customContent: customContent,  //自定義HTML內容
        msgTitle: msgTitle,            //title文字
        classes: classes,              //自定義class
        placement: placement,          //位置
        confirm: confirm,              //確認按鈕文字&動作
        cancel: cancel,                //取消按鈕文字&動作
        handler: handler,              //綁定在觸發元素上的 click 事件
        btnList: btnList,
    };
    switch (type) {
        case "modal":
            Object.assign(initOptions, { backdrop, backdropClasses, closable });
            break;
        case "toast":
            initOptions.style = style;
            break;
        case "popover":
            Object.assign(initOptions, { triggerType, offset });
            break;
        case "msg":
            initOptions.countdown = countdown;
            break;
    }
    initOptions = omitUndefined(initOptions);

    //popover 由 flowbite 自行監聽 trigger，只需建立一次
    if (type === "popover") {
        Notification.popover(trigger, initOptions);
        return parent;
    }

    //handler 會被綁定到 trigger 上，只在第一次呼叫時傳入，避免重複綁定
    let isFirstCall = true;
    trigger.addEventListener("click", () => {
        const options = isFirstCall ? initOptions : { ...initOptions, handler: undefined };
        isFirstCall = false;
        switch (type) {
            case "modal":
                Notification.modal(options, trigger);
                break;
            case "toast":
                Notification.toast(trigger, options);
                break;
            case "msg":
                Notification.msg(trigger, options);
                break;
        }
    });
    return parent;
};
