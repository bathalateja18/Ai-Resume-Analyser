
import React, { Fragment } from "react";
import { NavLink } from "react-router-dom";

import { RiBarChartBoxAiLine } from "react-icons/ri";
import { IoHomeOutline } from "react-icons/io5";
import { GoInfo } from "react-icons/go";
import { TbHistory } from "react-icons/tb";

import style from "./SideBar.module.css";

const SideBar = () => {
  return (
    <Fragment>
      <div id={style.main}>

        {/* Logo and Title */}
        <div id={style.header}>

          <div id={style.icon}>
            <div id={style.logo}>
              <RiBarChartBoxAiLine />
            </div>
          </div>

          <div id={style.content}>
            <h4>
              Ai Resume Analyzer
              <br />
              <p>Career Intelligence</p>
            </h4>
          </div>

        </div>

        {/* Navigation */}
        <div id={style.navigation}>

          <div id={style.home}>
            <NavLink id={style.homeLink} to="/" end
             className={({ isActive }) =>
                isActive ? style.active : ""
              }>
              <IoHomeOutline /> Home &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            </NavLink>
          </div>

          <div id={style.histore}>
            <NavLink id={style.histore} to="/analyseHistory" className={({ isActive }) =>
                isActive ? style.active : ""
              } >
              <TbHistory /> Analysis History
            </NavLink>
          </div>

          <div id={style.about}>
            <NavLink id={style.aboutLink} to="/about"  className={({ isActive }) =>
                isActive ? style.active : ""
              }>
              <GoInfo /> About &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            </NavLink>
          </div>

        </div>

        {/* Profile */}
        <div id={style.profile}>

          <div id={style.profileLogo}>
            <span>TB</span>
          </div>

          <div id={style.description}>
            <h4>
              Teja Bathala
              <br />
              <p>Software Engineer</p>
            </h4>
          </div>

        </div>

      </div>
    </Fragment>
  );
};

export default SideBar;
