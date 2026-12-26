import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import APP from "../App";
import AboutMainUI from "../About/AboutMainUI";
import AnalyseHistoryMainUI from "../AnalyseHistory/AnalyseHistoryMainUI";


let routing=createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
            {
                path:"/",
                element:<APP/>
            },
            {
                path:"/about",
                element:<AboutMainUI/>
            },
            {
                 path:"/analyseHistory",
                 element:<AnalyseHistoryMainUI/>
            }

        ]
    }
]);
const NavigationLinks=()=>
{

}

export default NavigationLinks;