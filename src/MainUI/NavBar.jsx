import React from "react";
import style from './NavBar.module.css'
import { MoonFilled, SunFilled } from '@ant-design/icons'
import {useTheme} from '../ContextApi'
const NavBar=({title,description})=>
{
  
  const { theme, toggleTheme } = useTheme();
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
    return(<>
    <main id={style.main}>

    <div id={style.dashboard}>
      <h3>{title}</h3>
     
      <p>{description}</p>
    </div>
     <div id={style.changeTheme}>
      <div id={style.icons} onClick={toggleTheme}>
         <button>
           {theme === 'light' ? (
            <><SunFilled /><span>&nbsp;&nbsp;Light</span></>
          ): (
            <><MoonFilled /><span>&nbsp;&nbsp;Dark</span></>
          )}
         </button>
        </div>
     </div>
    </main>
    </>)

}

export default NavBar;