
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from '../MainUI/NavBar'

import {
  FiFileText,
  FiSearch,
  FiArrowRight,
  FiPlus,
  FiTrash2,
  FiCalendar
} from "react-icons/fi";

import SearchBar from "./SearchBar";
import style from "./AnalyseHistoryMainUI.module.css";
import DevelopmentMarquee from "../components/DevelopmentMarquee";

const AnalyseHistoryMainUI = () => {
  const navigate = useNavigate();

  const [evaluations, setEvaluations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  // Load history from localStorage
  useEffect(() => {
    const storedHistory = JSON.parse(
      localStorage.getItem("analysisHistory") || "[]"
    );

    setEvaluations(storedHistory);
  }, []);

  // Filter history
  const filteredEvaluations = useMemo(() => {
    return evaluations.filter((item) =>
      item.resumeFileName
        ?.toLowerCase()
        .includes(submittedSearch.toLowerCase())
    );
  }, [evaluations, submittedSearch]);

  // Navigate to Home
  const handleNewAnalysis = () => {
    navigate("/");
  };

  // Delete individual evaluation
  const handleDelete = (id) => {
    const updatedHistory = evaluations.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(
      "analysisHistory",
      JSON.stringify(updatedHistory)
    );

    setEvaluations(updatedHistory);
  };

  // View report
  const handleViewDetails = (item) => {
    navigate("/review", {
      state: { analysis: item }
    });
  };

  const getScoreClass = (score) => {
    if (score >= 80) return style.highScore;
    if (score >= 70) return style.mediumScore;
    return style.lowScore;
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric"
    });
  };

  return (
    <div className={style.historyPage}>

      {/* Page Header */}
       <NavBar  title="Analysis History" description="Review past resume evaluations and reopen detailed reports" />
      <DevelopmentMarquee/>
      {/* Toolbar */}
      <section className={style.toolbar}>

        <div className={style.searchSection}>
            <br />
          <label>Filter Evaluations</label>

          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            onSearch={() =>
              setSubmittedSearch(searchTerm.trim())
            }
          />
        </div>

        <button
          className={style.newAnalysisButton}
          onClick={handleNewAnalysis}
        >
          <FiPlus />
          New Analysis
        </button>

      </section>

      {/* Desktop History Table */}
      <div className={style.tableWrapper}>
        <table className={style.historyTable}>

          <thead>
            <tr>
              <th>Resume File</th>
              <th>Analysis Date</th>
              <th>Match Score</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredEvaluations.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className={style.fileName}>
                    <FiFileText />
                    <span>{item.resumeFileName}</span>
                  </div>
                </td>

                <td>{formatDate(item.analysisDate)}</td>

                <td>
                  <span
                    className={`${style.scoreBadge} ${getScoreClass(
                      Number(item.matchScore) || 0
                    )}`}
                  >
                    {item.matchScore}%
                  </span>
                </td>

                <td>
                  <div className={style.actionButtons}>
                    <button
                      className={style.viewButton}
                      onClick={() => handleViewDetails(item)}
                    >
                      View Details
                    </button>

                    <button
                      className={style.deleteButton}
                      onClick={() => handleDelete(item.id)}
                      aria-label="Delete evaluation"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* Mobile History Cards */}
      <div className={style.mobileHistory}>

        {filteredEvaluations.map((item) => (
          <article
            className={style.historyCard}
            key={item.id}
          >
            <div className={style.cardFile}>
              <FiFileText />
              <span>{item.resumeFileName}</span>
            </div>

            <div className={style.cardDetails}>

              <div>
                <FiCalendar />
                <span>{formatDate(item.analysisDate)}</span>
              </div>

              <span
                className={`${style.scoreBadge} ${getScoreClass(
                  Number(item.matchScore) || 0
                )}`}
              >
                {item.matchScore}%
              </span>

            </div>

            <div className={style.cardActions}>
              <button
                className={style.viewButton}
                onClick={() => handleViewDetails(item)}
              >
                View Details <FiArrowRight />
              </button>

              <button
                className={style.deleteButton}
                onClick={() => handleDelete(item.id)}
                aria-label="Delete evaluation"
              >
                <FiTrash2 />
              </button>
            </div>

          </article>
        ))}

      </div>

      {/* Empty State */}
      {filteredEvaluations.length === 0 && (
        <div className={style.emptyState}>
          <FiSearch />
          <h3>
            {submittedSearch
              ? "No matching evaluations found"
              : "No analysis history yet"}
          </h3>
          <p>
            {submittedSearch
              ? "Try searching with another resume filename."
              : "Your completed resume analyses will appear here."}
          </p>

          <button
            className={style.newAnalysisButton}
            onClick={handleNewAnalysis}
          >
            <FiPlus />
            Start New Analysis
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className={style.historyFooter}>
        Showing {filteredEvaluations.length} of{" "}
        {evaluations.length} evaluations
      </footer>

    </div>
  );
};

export default AnalyseHistoryMainUI;
