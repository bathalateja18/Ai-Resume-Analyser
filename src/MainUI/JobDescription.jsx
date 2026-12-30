
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Card, Input, Button } from 'antd';
import { IoSparklesOutline } from "react-icons/io5";
import './JobDescription.css';

const { TextArea } = Input;

const JobDescription = () => {
   const navigate = useNavigate();
      // Navigate to Home
    const handleNewAnalysis = () => {
      navigate("/resumeAnalyse");
    };
  const [jobDescription, setJobDescription] = useState('');
 
  const handleAnalyze = () => {
    if (!jobDescription.trim()) {
      alert('Please enter a job description');
      return;
    }
   handleNewAnalysis()
    console.log('Analyzing Job Description:', jobDescription);

    // Connect your Spring Boot backend API here
  };

  return (
    <Card className="job-card">

      <h3>2. Target Job Description</h3>

      <p className="job-subtitle">
        Paste the job requirements to compute skill match
        and tailored improvements.
      </p>

      <label className="job-label">
        Job Description
      </label>

      <TextArea
        className="job-textarea"
        placeholder="Paste the job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        maxLength={5000}
        showCount={false}
      />

      <div className="job-footer">
        <span>
          AI extracts technical skills, seniority signals,
          and domain keywords.
        </span>

        <span className="character-count">
          {jobDescription.length} chars
        </span>
      </div>

      <div className="job-actions">

        <span className="analysis-time">
          Estimated analysis time: ~3 seconds
        </span>

       
         
           <Button
             type="primary"
             icon={<IoSparklesOutline  size={16} />}
             onClick={handleAnalyze}
             className="analyze-button"
           >
             Analyze Resume
           </Button>
     

      </div>

    </Card>
  );
};

export default JobDescription;
