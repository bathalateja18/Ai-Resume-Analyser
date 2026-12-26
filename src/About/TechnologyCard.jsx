import { Fragment } from 'react';
import style from './technologyCard.module.css'
const TechnologyCard=({title,language,description})=>
{

    return(
        <Fragment>
           <div id={style.card}>
            <div id={style.title}>      <h4>&nbsp;&nbsp;&nbsp;{title}</h4></div>
            <div id={style.language}>   <h3>&nbsp;&nbsp;&nbsp;{language}</h3></div>
            <div id={style.description}> <p>{description}</p></div>
           
           </div>
        </Fragment>
    )


}

export default TechnologyCard;