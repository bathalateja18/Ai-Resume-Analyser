import React, { Fragment } from "react";
import styel from '../MainUI/HeaderCard.module.css'

const HeaderCard=({top,middle,bottom})=>
{
    return (<Fragment>
        <div id={styel.card}>
            <p  id={styel.top}>{top}</p>
            <h2 id={styel.middle}>{middle}</h2>
            <p  id={styel.bottom}>{bottom}</p>
        </div>
    </Fragment>)

}

export default HeaderCard;
