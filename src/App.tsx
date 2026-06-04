import Titlebar from "@/components/titlebar"
import { Route, Routes, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import HomePage from "@/pages/home";
import SettingsPage from "@/pages/settings";
import CountersPage from "@/pages/counters";

const App = () => {
  const location = useLocation();

  return (
    <div className="app-shell dark">
      <Titlebar />
      <AnimatePresence mode="wait">
        <div className="app-content flex-1 w-full h-full overflow-hidden px-2 py-1">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/counters" element={<CountersPage />} />
          </Routes>
        </div>
      </AnimatePresence>
    </div>
  )
}

export default App
