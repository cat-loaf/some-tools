import { Home07Icon, Settings01Icon, OneSquareIcon, Timer01Icon, StopWatchIcon } from "@hugeicons/core-free-icons";
import { Bug, Ellipsis, type LucideIcon } from "lucide-react";
import { IN_DEV } from "@/AppState";


import HomePage from "@/pages/home";
import SettingsPage from "@/pages/settings";
import CountersPage from "@/pages/counters";
import TimersPage from "@/pages/timers";
import StopwatchesPage from "@/pages/stopwatches";
import DebugPage from "@/pages/debug";
import AuthenticatorsPage from "@/pages/authenticators";



export type MultiIcon =
  | { type: "lucide"; icon: LucideIcon }
  | { type: "huge"; icon: any }
  | { type: "custom"; icon: React.ReactNode };

export type TabConfig = {
  width?: number;
  height?: number;
  name?: string;
  icon: MultiIcon;
  loc: string;
  page: React.ComponentType;
};

export type Routes = Record<string, TabConfig>;
export const routes: Routes = {
  settings: {
    width: 350, height: 480,
    icon: { type: "huge", icon: Settings01Icon },
    loc: "/settings", page: SettingsPage
  },
  home: {
    width: 650, height: 375,
    icon: { type: "huge", icon: Home07Icon },
    loc: "/", page: HomePage
  },
  counters: {
    width: 475, height: 375, name: "Counters",
    icon: { type: "huge", icon: OneSquareIcon },
    loc: "/counters", page: CountersPage
  },
  timers: {
    width: 475, height: 375, name: "Timers",
    icon: { type: "huge", icon: Timer01Icon },
    loc: "/timers", page: TimersPage
  },
  stopwatches: {
    width: 475, height: 375, name: "Stopwatch",
    icon: { type: "huge", icon: StopWatchIcon },
    loc: "/stopwatches", page: StopwatchesPage
  },
  // auth: { width: 400, height: 300, name: "Auth", icon: LockedIcon, loc: "/auth" },
};

if (IN_DEV) {
  // routes.debug = {
  //   icon: { type: "lucide", icon: Bug },
  //   loc: "/debug", page: DebugPage
  // };
}