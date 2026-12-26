import { Fragment } from "react"
import style from './AboutSectionHeader.module.css'


const AboutSectionHeader =()=>
{
    return(
        <Fragment>
            <div id={style.parent}>
              <div id={style.main}>
                  <div id={style.title}>
                       &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<h1>Project Overview <p>Portfolio-grade SaaS application for automated resume evaluation</p></h1>
                      
                  </div>
                  <div id={style.description}>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      <p>AI Resume Analyzer helps software engineers and technical candidates benchmark their resumes against real job descriptions before applying. By parsing PDF and DOCX documents into structured skill graphs, it surfaces quantitative match scores, highlights missing competencies, and generates targeted bullet-point improvements.</p>
                  </div>
              </div>
            </div>
            
        </Fragment>
    )
}

export default AboutSectionHeader;