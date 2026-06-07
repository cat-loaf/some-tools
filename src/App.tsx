import Titlebar from "@/components/titlebar"
import { Route, Routes, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import { Toaster } from "@/components/ui/sonner";
import { routes } from "@/Routes";

const App = () => {
  const location = useLocation();
  return (
    <div className="app-shell dark">
      <Titlebar />
      <AnimatePresence mode="wait">
        <div className="app-content flex-1 w-full h-full px-2 py-1 overflow-auto ">
          <Routes location={location} key={location.pathname}>
            {Object.entries(routes).map(([key, { page: Page }]) => (
              <Route key={key} path={routes[key].loc} element={<Page />} />
            ))}
            {/* <Route path="/" element={<HomePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/counters" element={<CountersPage />} />
            <Route path="/timers" element={<TimersPage />} />
            <Route path="/stopwatches" element={<StopwatchesPage />} />
            <Route path="/debug" element={<DebugPage />} />
            <Route path="/auth" element={<AuthenticatorsPage />} />
            <Route path="/all-tools" element={<AllToolsPage />} /> */}
          </Routes>
        </div>
      </AnimatePresence>
      <Toaster />
    </div >
  )
}

export default App
