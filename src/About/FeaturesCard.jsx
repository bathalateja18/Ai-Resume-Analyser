
import { Fragment } from 'react';
import style from './featiresCard.module.css'
const FeaturesCard=({icon,title,description})=>
{
    return (
        <Fragment>
            <div id={style.main}>
                <div id={style.title}>
                    &nbsp;&nbsp;&nbsp;&nbsp; <span>{icon}</span>
                    <h4>&nbsp;&nbsp;{title}</h4>
                </div>
                <div id={style.description}>
                  &nbsp;&nbsp;&nbsp;&nbsp;<div id={style.content}><p>{description}</p></div>
                    
                </div>
            </div>
        </Fragment>
    )

}

export default FeaturesCard;
