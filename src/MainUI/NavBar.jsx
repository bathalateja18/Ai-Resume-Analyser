import React from "react";
import style from './NavBar.module.css'
import { MoonFilled, SunFilled } from '@ant-design/icons'
import {useTheme} from '../ContextApi'
const NavBar=()=>
{
  
  const { theme, toggleTheme } = useTheme();
  console.log("theam "+theme);
  console.log("toggleTheme "+toggleTheme);

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
    return(<>
    <main id={style.main}>

    <div id={style.dashboard}>
      <h3>DashBoard</h3>
     
      <p>Upload a resume and compare it againist your target role</p>
    </div>
     <div id={style.changeTheme}>
      <div id={style.icons} onClick={toggleTheme}>
         <button>
           {theme === 'light' ? (
            <SunFilled  />
          ) : (
            <MoonFilled />
          )}
         </button>
        </div>
     </div>
    </main>
    </>)

}

export default NavBar;