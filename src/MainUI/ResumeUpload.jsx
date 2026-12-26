import React, { Fragment } from "react";
import DragDrop from "./DragDrop";
import style from './ResumeUpload.module.css'
import JobDescription from "./JobDescription";

const ResumeUpload=()=>
{

    return(
        <Fragment>
            
            <div id={style.upload}>
                
            <DragDrop/>
            <JobDescription/>
            </div>
        </Fragment>
    )
}

export default ResumeUpload;