import { NavLink } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import { TbHistory } from "react-icons/tb";
import { GoInfo } from "react-icons/go";
import styles from "./MobileBottomNav.module.css";

const MobileBottomNav = () => (
  <nav className={styles.bottomNav} aria-label="Mobile navigation">
    <NavLink to="/" end><IoHomeOutline /><span>Home</span></NavLink>
    <NavLink to="/analyseHistory"><TbHistory /><span>History</span></NavLink>
    <NavLink to="/about"><GoInfo /><span>About</span></NavLink>
  </nav>
);

export default MobileBottomNav;
