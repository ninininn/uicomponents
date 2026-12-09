import { NavBar } from "../Navbar";
import "../Navbar.css";

// ⚠️ WIP：NavBar 尚未完成（_init() 未被呼叫，items 不會渲染），此 story 僅作為佔位
export const createNavBar = () => {
  let parent = document.createElement("div");
  parent.className = "mx-auto grid place-items-center gap-2";

  const note = document.createElement("p");
  note.className = "text-sm text-gray-500";
  note.textContent = "🚧 NavBar 元件開發中，目前不會渲染任何內容。";

  const navBarInstance = new NavBar({});
  parent.append(note, navBarInstance.el);

  return parent;
};
