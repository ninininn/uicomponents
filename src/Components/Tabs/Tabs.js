import "./Tabs.css";
import { Dom } from "../../Utils/Dom";
import { BaseComponent } from "../BaseCompo";

var defaultTabsConfig = {
  orientation: 'vertical',//horizontal,vertical
  placement: 'top',//start,end,top,bottom
  varient: '',
  theme: 'var(--color-primary-500)'
};

export class Tabs extends BaseComponent {
  constructor(config = {}, tabs = []) {
    const tabsContainer = document.createElement('div');
    tabsContainer.classList.add('tabs');
    tabsContainer.setAttribute("role", "tablist");
    tabsContainer.setAttribute("tabindex", "0");
    const mergedConfig = Object.assign({}, defaultTabsConfig, config);
    super(tabsContainer, mergedConfig.theme);
    this.UItype = "Tabs";
    this._config = mergedConfig;
    this.tablist = tabs.map((tab, index) => new TabItem(tab, index));
    // 每個 tab 對應一個 panel（不用 concat，避免 content 為陣列時被攤平而錯位）
    this.panel = new Panel(tabs.map((tab) => tab.content));
    this.activeTabIndex = this._checkActive(tabs);
    this._createTabs();
    this._bindEvent();
  }

  _checkActive(tabs) {
    let activeIndex = tabs.findIndex((tab) => tab.active);
    return activeIndex < 0 ? 1 : ++activeIndex;
  }

  render() {
    Dom.setProp(this.el, '--theme', this._theme);
  }

  _createTabs() {
    this.render();
    const isVertical = this._config.orientation === 'vertical';
    const isFront = this._config.placement === 'start' || this._config.placement === 'top';

    if (!isVertical) {//水平樣式時
      this.el.classList.add("flex");
      if (!isFront) {
        this.el.classList.add("flex-row-reverse");
      }
    } else {
      if (!isFront) {
        this.el.classList.add("flex-col-reverse");
      } else {
        this.el.classList.add("flex-col");
      }
    }

    this.setActiveTab(this.activeTabIndex);

    this.el.setAttribute("aria-orientation", this._config.orientation);
    const tablist = document.createElement("div");
    tablist.classList.add("tab-list");
    tablist.append(...this.tablist.map(tab => tab.el));
    this.el.append(tablist, this.panel.el);
  }

  _bindEvent() {
    this.onevent(this.el, "click", (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tab && this.el.contains(tab)) {
        this.setActiveTab(tab.dataset.tabindex);
      }
    });
  }

  setActiveTab(index) {
    const tabIndex = Number(index);
    if (!Number.isInteger(tabIndex) || tabIndex < 1 || tabIndex > this.tablist.length) {
      console.warn(`Tabs：tab 序號 ${index} 不存在（範圍 1 ~ ${this.tablist.length}）`);
      return;
    }
    this.activeTabIndex = tabIndex;

    this.tablist.forEach((tab) => {
      const isSelected = tab.tabIndex === tabIndex;
      tab.activeState = isSelected;
      if (isSelected) {
        tab.el.dataset.tabselected = "";
        tab.el.setAttribute("aria-selected", "true");
      } else {
        delete tab.el.dataset.tabselected;
        tab.el.setAttribute("aria-selected", "false");
      }
    });

    this.panel.panels.forEach((panel) => {
      const panelIndex = Number(panel.dataset.panelindex);
      if (tabIndex === panelIndex) {
        panel.classList.remove("hidden");
      } else {
        panel.classList.add("hidden");
      }
    });
  }
}

class TabItem extends BaseComponent {
  constructor({ title, content, active }, index) {
    const tab = document.createElement("button");
    tab.type = "button";
    super(tab);
    this.UItype = "tab-item";
    this.tabTitle = title;
    this.tabIndex = ++index;
    this.panel = content;
    this.activeState = !!active;
    this._createTab();
  }

  _createTab() {
    const tab = this.el;
    const tabTitle = document.createElement("div");
    tab.classList.add("tab-item");
    tab.setAttribute("role", "tab");
    tabTitle.textContent = this.tabTitle;
    tabTitle.classList.add("pointer-events-none");
    tab.appendChild(tabTitle);
    tab.setAttribute("data-tabindex", this.tabIndex);
    return tab;
  }
}

class Panel extends BaseComponent {
  constructor(contentsArr) {
    const panelContainer = document.createElement("div");
    super(panelContainer);
    this.UItype = "Panel";
    this.panels = contentsArr.map((content, index) => {
      let panel = document.createElement('div');
      panel.classList.add("panel");
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("data-panelindex", ++index);
      if (content instanceof Node) {
        panel.appendChild(content);
      } else {
        panel.textContent = content ?? "";
      }
      return panel;
    });
    this.contents = contentsArr;
    this._createPanel();
  }
  _createPanel() {
    let panelContainer = this.el;
    panelContainer.classList.add("panel-container");
    panelContainer.append(...this.panels);
    return panelContainer;
  }
}
