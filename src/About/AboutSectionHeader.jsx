import style from './AboutSectionHeader.module.css';

const AboutSectionHeader = () => {
  return (
    <section className={style.parent} aria-labelledby="about-project-title">
      <div className={style.main}>
        <div className={style.title}>
          <h1 id="about-project-title">Project Overview</h1>
          <p>Portfolio-grade SaaS application for automated resume evaluation</p>
        </div>

        <div className={style.description}>
          <p>
            AI Resume Analyzer helps software engineers and technical candidates
            benchmark their resumes against real job descriptions before applying.
            By parsing PDF and DOCX documents into structured skill graphs, it
            surfaces quantitative match scores, highlights missing competencies,
            and generates targeted bullet-point improvements.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionHeader;
