import { createBrowserRouter } from "react-router-dom";

import Layout from "./Layout";
import LandingPage from "./MainUI/LandingPage";
import AboutMainUI from "./About/AboutMainUI";
import AnalyseHistoryMainUI from "./AnalyseHistory/AnalyseHistoryMainUI";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <LandingPage />
      },
      {
        path: "about",
        element: <AboutMainUI />
      },
      {
        path: "analyseHistory",
        element: <AnalyseHistoryMainUI />
      }
    ]
  }
]);

export default router;