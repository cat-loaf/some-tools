import Titlebar from "@/components/titlebar"
import { Route, Routes, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import HomePage from "@/pages/home";
import SettingsPage from "@/pages/settings";
import CountersPage from "@/pages/counters";
import TimersPage from "@/pages/timers";
import StopwatchesPage from "@/pages/stopwatches";
import DebugPage from "@/pages/debug";
import AuthenticatorsPage from "@/pages/authenticators";
import { Toaster } from "@/components/ui/sonner";

const App = () => {
  const location = useLocation();
  return (
    <div className="app-shell dark">
      <Titlebar />
      <AnimatePresence mode="wait">
        <div className="app-content flex-1 w-full h-full px-2 py-1 overflow-auto ">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/counters" element={<CountersPage />} />
            <Route path="/timers" element={<TimersPage />} />
            <Route path="/stopwatches" element={<StopwatchesPage />} />
            <Route path="/debug" element={<DebugPage />} />
            <Route path="/auth" element={<AuthenticatorsPage />} />
          </Routes>
        </div>
      </AnimatePresence>
      <Toaster />
    </div >
  )
}

export default App
