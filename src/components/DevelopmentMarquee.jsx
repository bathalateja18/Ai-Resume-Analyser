import React from "react";
import style from "./DevelopmentMarquee.module.css";

const DevelopmentMarquee = () => {
  return (
    <div className={style.marquee}>
      <div className={style.marqueeContent}>
        <span>
          🚧 Backend integration is currently under development.
          Some features may use sample data.
        </span>
      </div>
    </div>
  );
};

export default DevelopmentMarquee;