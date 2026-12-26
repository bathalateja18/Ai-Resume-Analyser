import { Outlet } from "react-router-dom";
import SideBar from "./sideBar/SideBar";
import "./App.css";

function Layout() {
  return (
    <div id="outer">

      <div id="sideBar">
        <SideBar />
      </div>

      <div id="main">
        <Outlet />
      </div>

    </div>
  );
}

export default Layout;