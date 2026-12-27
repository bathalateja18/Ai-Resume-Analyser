
import { Fragment } from 'react'
import style from './TechnologyAboutSection.module.css'
import TechnologyCard from './TechnologyCard'
const TechnologyAboutSection=()=>
{
    const technologyStack = [
  {
    id: 1,
    title: "Frontend Framework",
    language: "React.js 18",
    description: "Component-driven SPA architecture with reusable hooks"
  },
  {
    id: 2,
    title: "UI Component Library",
    language: "Ant Design 5",
    description: "Layout, Upload, Progress, Table, and ConfigProvider theming"
  },
  {
    id: 3,
    title: "Styling & Tokens",
    language: "Tailwind CSS",
    description: "Light/dark semantic tokens and responsive grid layout"
  },
  {
    id: 4,
    title: "Document Parsing",
    language: "PDF.js & Mammoth.js",
    description: "Structured text extraction from PDF and DOCX files"
  },
  {
    id: 5,
    title: "AI Scoring Engine",
    language: "Node.js & LLM API",
    description: "Semantic skill matching and actionable resume critique"
  },
  {
    id: 6,
    title: "Export & Reporting",
    language: "React-PDF",
    description: "Downloadable summary reports with score & skill breakdown"
  }
];
    return (
        <Fragment>
            <div id={style.main}>
               

               <div id={style.mainCard}>
                 <div id={style.title}>
                    <br />
                    <h1>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Technology Stack <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Core frontend ,UI system, and backend analysis components</p></h1>
                    <br />
                    
                </div>

                <div id={style.cardsSection}>
                    <div id={style.cardscontainer}>
                      {technologyStack.map((card) => (
                     <div className={style.cards} key={card.id}>
                         <TechnologyCard title={card.title} language={card.language} description={card.description} />
                        </div>
                      ))}
                      
                   </div>
                </div>
               </div>

                   
 
            </div>
        </Fragment>
    )
}

export default TechnologyAboutSection