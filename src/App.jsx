import React, { Fragment } from "react";
import Navbar from './MainUI/NavBar'
import Header from "./MainUI/Header";
import './App.css'


let APP =()=>
{
  return(
    <Fragment>
      <div id="outer">
         <div id="sideBar"></div>
         <div id="main">
           <Navbar/>
           <Header/>
         </div>
      </div>

    </Fragment>
  )
}

export default APP;