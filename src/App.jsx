import React from "react";
import { RouterProvider } from "react-router-dom";
import router from "./Router";
import { useEffect } from "react";

function App() {
  useEffect(()=>{
   document.title=`Ai Resume Analyser`
  
  },[0]) 
  return <RouterProvider router={router} />;
}

export default App;