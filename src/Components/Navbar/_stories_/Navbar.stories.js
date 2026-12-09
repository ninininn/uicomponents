import { createNavBar } from "./NavbarStory";
import "../Navbar.css";
import NavbarAPIdoc from "./NavbarAPIdoc.mdx";

// ⚠️ WIP：NavBar 元件尚在開發中
export default {
  title: "Components/NavBar",
  tags: ["autodocs", "wip"],
  parameters: {
    docs: {
      page: NavbarAPIdoc,
    },
    //元件尚未讀取任何設定，暫不提供 controls
    controls: { disable: true },
  },
  render: () => createNavBar(),
};

export const NavBar = {};
