import FeaturesCard from "./FeaturesCard"
import { PiFileArrowUp } from "react-icons/pi";
import { RiLoader3Fill } from "react-icons/ri";
import { IoSparklesOutline } from "react-icons/io5";
import { VscHistory } from "react-icons/vsc";
import style from './AboutFeaturesSection.module.css'
const AboutFeaturesSection=()=>
{
    return(

        <section className={style.section}>
            <h1 className={style.heading}>Key Features</h1>
            <div className={style.main}>
              <div className={style.cards}>
                  <FeaturesCard icon={<PiFileArrowUp />} title="Validated PDF & DOCX Parsing" description="Client-side MIME and file-size validation with instant status feedback before extracting resume sections."/>
                  <FeaturesCard icon={<RiLoader3Fill />} title="Quantitative Match Scoring" description="Visualizes overall role alignment with a circular progress indicator and categorized matching vs. missing skills."/>
                  <FeaturesCard icon={<IoSparklesOutline />} title="AI Improvement Suggestions" description="Prioritizes actionable edits by impact level and summarizes existing resume strengths for interview prep."/>
                  <FeaturesCard icon={<VscHistory />} title="Persistent Analysis History" description="Tracks past resume iterations, analysis dates, and match scores in a searchable table with one-click report access."/>
              </div>
          
            </div>
        </section>
    )
}

export default AboutFeaturesSection