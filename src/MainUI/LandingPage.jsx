
import React from "react";

import NavBar from "./NavBar";
import Header from "./Header";
import ResumeUpload from "./ResumeUpload";
import './LandingPage.css'

const LandingPage = () => {
  return (
    <div className="landing-page">

      <NavBar
        title="Dashboard"
        description="Upload a resume and compare it against your target role"
      />

      <Header />

      <ResumeUpload />

    </div>
  );
};

export default LandingPage;
