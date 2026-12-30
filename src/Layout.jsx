import { Outlet } from "react-router-dom";
import SideBar from "./sideBar/SideBar";
import "./App.css";
import "./responsive.css";
import MobileBottomNav from "./sideBar/MobileBottomNav";

function Layout() {
  return (
    <div id="outer">

      <div id="sideBar">
        <SideBar />
      </div>

      <main id="main">
        <Outlet />
      </main>
     

      <MobileBottomNav />

    </div>
  );
}

export default Layout;