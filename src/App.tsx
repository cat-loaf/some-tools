import Titlebar from "@/components/titlebar"
import { Route, Routes, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import HomePage from "@/pages/home";
import SettingsPage from "@/pages/settings";
import CountersPage from "@/pages/counters";
import { useEffect, useState } from "react";

const App = () => {
  const location = useLocation();

  // add text with current window width/height floating for debugging
  // const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  // useEffect(() => {
  //   const handleResize = () => {
  //     // trigger re-render to update size display
  //     setSize({ width: window.innerWidth, height: window.innerHeight });
  //   };
  //   window.addEventListener("resize", handleResize);
  //   return () => {
  //     window.removeEventListener("resize", handleResize);
  //   };
  // }, []);
  return (
    <div className="app-shell dark">
      <Titlebar />
      <AnimatePresence mode="wait">
        <div className="app-content flex-1 w-full h-full px-2 py-1 overflow-auto">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/counters" element={<CountersPage />} />
          </Routes>
        </div>
        {/* <div className="fixed bottom-4 right-4 bg-black text-white p-2 rounded-md"> */}
        {/* {size.width} x {size.height} */}
        {/* </div> */}
      </AnimatePresence>
    </div >
  )
}

export default App
