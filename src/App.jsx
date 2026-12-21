import React, { Fragment } from "react";
import Navbar from './MainUI/NavBar'
import Header from "./MainUI/Header";
import './App.css'
import DragDrop from "./MainUI/DragDrop";
import ResumeUpload from "./MainUI/ResumeUpload";


let APP =()=>
{
  return(
    <Fragment>
      <div id="outer">
         <div id="sideBar"></div>
         <div id="main">
           <Navbar/>
           <Header/>
           <ResumeUpload/>
         </div>
      </div>

    </Fragment>
  )
}

export default APP;