import React, { Fragment } from "react";
import HeaderCard from './HeaderCard'
import style from './Header.module.css'

const Header=()=>
{
    return (
        <Fragment>
            <div id={style.cards}>
                <HeaderCard top="Supported Formats" middle="PDF & DOCX" bottom="Max file size 5 MB per upload"/>
                <HeaderCard top="Recent Match Average" middle="80%" bottom="Accross five evaluated resumes"/>
                <HeaderCard top="Last Evaluation" middle="DEC 19, 2026" bottom="Teja_Bathal_Resume"/>
            </div>
        </Fragment>
    )
}
export default Header;