
import { Fragment } from "react";
import { NavLink } from "react-router-dom";

import { Button } from "antd";
import { DownloadOutlined } from "@ant-design/icons";

import {
  FiCheckCircle,
  FiXCircle,
  FiAward
} from "react-icons/fi";

import { IoBulbOutline } from "react-icons/io5";

import NavBar from "../MainUI/NavBar";
import DevelopmentMarquee from "../components/DevelopmentMarquee";

import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

import style from "./ResumeAnalyse.module.css";

const ResumeAnalyse = () => {

  // Temporary sample analysis data
  const matchScore = 86;

  const matchingSkills = [
    "React.js",
    "TypeScript",
    "Ant Design",
    "Tailwind CSS",
    "RESTful APIs",
    "Jest Testing",
    "WCAG AA",
    "GitHub Actions",
    "Responsive UI"
  ];

  const missingSkills = [
    "GraphQL",
    "Cypress E2E",
    "Docker"
  ];

  const strengths = [
    {
      title: "Quantified Performance Impact",
      description:
        "Clearly cites a 38% reduction in dashboard bundle size and 1.2s faster First Contentful Paint."
    },
    {
      title: "Enterprise Ant Design & React Ownership",
      description:
        "Demonstrates 5 years of production React + TypeScript architecture with custom Ant Design component libraries."
    },
    {
      title: "Accessibility & CI/CD Discipline",
      description:
        "Highlights WCAG AA remediation and automated Jest coverage gates in GitHub Actions."
    }
  ];

  const suggestions = [
    {
      title: "Add GraphQL & Apollo Client Context",
      description:
        "Mention any schema querying, caching, or state-management work if you have used GraphQL alongside REST APIs.",
      impact: "High Impact",
      type: "high"
    },
    {
      title: "Surface End-to-End Testing Coverage",
      description:
        "Your resume lists Jest unit tests; add E2E browser testing (Cypress or Playwright) under your QA bullet points.",
      impact: "Medium Impact",
      type: "medium"
    },
    {
      title: "Include Containerized Deployment Note",
      description:
        "Add Docker to your DevOps skills only if you have containerized frontend builds in CI/CD.",
      impact: "Quick Win",
      type: "quick"
    }
  ];

  // Download report using browser print
  const handleDownload = () => {
    window.print();
  };

  return (
    <Fragment>

      <div className={style.page}>

        {/* Navigation Header */}
        <NavBar
          title="Resume Analyse"
          description="Teja_Bathala_SDE1_Resume.pdf, Software Development Engineer 1"
        />

        {/* Backend Development Announcement */}
        <DevelopmentMarquee />
        <br />

        {/* Top Actions */}
        <div className={style.topActions}>

          <NavLink
            className={style.backLink}
            to="/"
          >
            ← Analyze Another Resume
          </NavLink>

          <Button
            type="primary"
            size="large"
            icon={<DownloadOutlined />}
            className={style.downloadButton}
            onClick={handleDownload}
          >
            Download Report
          </Button>

        </div>

        {/* First Row */}
        <section className={style.topGrid}>

          {/* Resume Match Score */}
          <div className={`${style.card} ${style.scoreCard}`}>

            <h3>Resume Match Score</h3>

            <div className={style.progressWrapper}>

              <CircularProgressbar
                value={Math.min(100, Math.max(0, matchScore))}
                text={`${matchScore}%`}
                styles={{
                  path: {
                    stroke: "#a9c8ff",
                    strokeLinecap: "round",
                    transition: "stroke-dashoffset 1s ease"
                  },
                  trail: {
                    stroke: "#383844"
                  },
                  text: {
                    fill: "dodgerblue",
                    fontSize: "21px",
                    fontWeight: "bold"
                  }
                }}
              />

              <span className={style.scoreLabel}>
                Strong Fit
              </span>

            </div>

            <p className={style.scoreDescription}>
              Your profile matches 9 of 12 required technical
              competencies for Senior Frontend Engineer.
            </p>

          </div>

          {/* Matching and Missing Skills */}
          <div className={`${style.card} ${style.skillsCard}`}>

            {/* Matching Skills */}
            <div className={style.skillsSection}>

              <div className={style.sectionHeading}>

                <h3>Matching Skills</h3>

                <span className={style.countBadge}>
                  {matchingSkills.length}
                </span>

              </div>

              <div className={style.skillList}>

                {matchingSkills.map((skill, index) => (
                  <span
                    key={index}
                    className={style.matchingSkill}
                  >
                    <FiCheckCircle />
                    {skill}
                  </span>
                ))}

              </div>

            </div>

            <div className={style.skillDivider}></div>

            {/* Missing Skills */}
            <div className={style.skillsSection}>

              <div className={style.sectionHeading}>

                <h3>Missing Skills</h3>

                <span className={style.missingCount}>
                  {missingSkills.length}
                </span>

              </div>

              <div className={style.skillList}>

                {missingSkills.map((skill, index) => (
                  <span
                    key={index}
                    className={style.missingSkill}
                  >
                    <FiXCircle />
                    {skill}
                  </span>
                ))}

              </div>

            </div>

          </div>

        </section>

        {/* Second Row */}
        <section className={style.bottomGrid}>

          {/* Resume Strengths */}
          <div className={`${style.card} ${style.strengthCard}`}>

            <h3 className={style.cardTitle}>
              <FiAward />
              Resume Strengths
            </h3>

            <div className={style.strengthList}>

              {strengths.map((item, index) => (
                <div
                  className={style.strengthItem}
                  key={index}
                >

                  <FiCheckCircle className={style.strengthIcon} />

                  <div>

                    <h4>{item.title}</h4>

                    <p>{item.description}</p>

                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* AI Improvement Suggestions */}
          <div className={`${style.card} ${style.suggestionCard}`}>

            <h3 className={style.cardTitle}>
              <IoBulbOutline />
              AI Improvement Suggestions
            </h3>

            <div className={style.suggestionList}>

              {suggestions.map((item, index) => (
                <div
                  className={style.suggestionItem}
                  key={index}
                >

                  <div className={style.suggestionHeading}>

                    <h4>{item.title}</h4>

                    <span
                      className={`${style.impactBadge} ${
                        style[item.type]
                      }`}
                    >
                      {item.impact}
                    </span>

                  </div>

                  <p>{item.description}</p>

                </div>
              ))}

            </div>

          </div>

        </section>

      </div>

    </Fragment>
  );
};

export default ResumeAnalyse;
