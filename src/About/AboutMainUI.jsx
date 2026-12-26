import React, { Fragment } from "react";
import NavBar from "../MainUI/NavBar";
import AboutSectionHeader from "./AboutSectionHeader";
import AboutFeaturesSection from "./AboutFeaturesSection";
import TechnologyAboutSection from "./TechnologyAboutSection";

const AboutMainUI=()=>
{
    return(
        <Fragment>
            <NavBar title="About" description="Architecture, Capabilities, and technology stack"/> <br />
            <AboutSectionHeader/>
            <AboutFeaturesSection/>
            <br />
            <TechnologyAboutSection/>
        </Fragment>
    )
}

export default AboutMainUI;