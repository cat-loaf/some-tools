import { Cancel01Icon, MinusSignIcon, PinIcon, PinOffIcon, Settings01Icon, OneSquareIcon, Home07Icon, Bug02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { LogicalSize } from "@tauri-apps/api/dpi";
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { useEffect, useRef } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { type ActiveTab, useAppState } from "@/AppState";

const buttonSize = 20;

type TabConfig = {
  width?: number;
  height?: number;
  name?: string;
  icon: typeof Settings01Icon;
  loc: string;
};

const tabs: Record<ActiveTab, TabConfig> = {
  settings: { width: 640, height: 480, icon: Settings01Icon, loc: "/settings" },
  home: { width: 650, height: 375, name: "Home", icon: Home07Icon, loc: "/" },
  counters: { width: 650, height: 375, name: "Counters", icon: OneSquareIcon, loc: "/counters" },
  debug: { icon: Bug02Icon, loc: "/debug" },
};

const Titlebar = () => {
  const hasRestoredWindowSize = useRef(false);
  const activeTab = useAppState((state) => state.activeTab);
  const isPinned = useAppState((state) => state.alwaysOnTop);
  const hasHydrated = useAppState((state) => state.hasHydrated);
  const setActiveTab = useAppState((state) => state.setActiveTab);
  const setAlwaysOnTop = useAppState((state) => state.setAlwaysOnTop);
  const setWindowSize = useAppState((state) => state.setWindowSize);
  const navigate = useNavigate();

  const togglePin = async () => {
    const window = await getCurrentWindow();
    const nextIsPinned = !isPinned;
    await window.setAlwaysOnTop(nextIsPinned);
    setAlwaysOnTop(nextIsPinned);
  }

  const handleTabChange = (value: string) => {
    if (value in tabs) {
      setActiveTab(value as ActiveTab);
    }
  }

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    void getCurrentWindow().setAlwaysOnTop(isPinned);
  }, [hasHydrated, isPinned]);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    const tab = tabs[activeTab];
    const appWindow = getCurrentWindow();

    navigate(tab.loc);

    if (tab.width === undefined || tab.height === undefined) {
      return;
    }

    const tabWidth = tab.width;
    const tabHeight = tab.height;

    void appWindow.setMinSize(new LogicalSize(tabWidth, tabHeight));

    if (hasRestoredWindowSize.current) {
      void appWindow.setSize(new LogicalSize(tabWidth, tabHeight));
      return;
    }

    hasRestoredWindowSize.current = true;
    void appWindow.innerSize().then((size) => {
      const savedSize = useAppState.getState().windowSize;
      const savedWidth = savedSize?.width ?? size.width;
      const savedHeight = savedSize?.height ?? size.height;

      void appWindow.setSize(
        new LogicalSize(
          Math.max(savedWidth, tabWidth),
          Math.max(savedHeight, tabHeight),
        ),
      );
    });
  }, [activeTab, hasHydrated, navigate]);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    const appWindow = getCurrentWindow();
    let unlisten: (() => void) | undefined;

    void appWindow.innerSize().then((size) => {
      setWindowSize({ width: size.width, height: size.height });
    });

    void appWindow.onResized(({ payload }) => {
      setWindowSize({ width: payload.width, height: payload.height });
    }).then((listener) => {
      unlisten = listener;
    });

    return () => {
      unlisten?.();
    };
  }, [hasHydrated, setWindowSize]);

  return (
    <div
      className="font-garet titlebar font-bold flex h-10 items-center bg-[#181818] text-white select-none border-b px-1"
    >
      <div data-tauri-drag-region className="pr-4 flex items-center gap-2 text-xs ml-1">
        <img src="/icon-transparent.png" alt="Icon" className="w-6 h-6 select-none pointer-events-none" />
        Kat's Tools
      </div>

      <div data-tauri-drag-region className="flex-1 h-full" />

      <Tabs value={activeTab} onValueChange={handleTabChange}>
        <TabsList >
          {Object.entries(tabs).map(([key, tab]) => (
            <TabsTrigger key={key} value={key}>
              <HugeiconsIcon icon={tab.icon} size={buttonSize} />
              {tab.name && <span className="hidden sm:block">{tab.name}</span>}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div data-tauri-drag-region className="flex-1 h-full" />


      <ButtonGroup>
        <PinButton isPinned={isPinned} togglePin={togglePin} />
        <Button
          variant="secondary"
          onMouseDown={(event) => event.stopPropagation()}
          onClick={() => getCurrentWindow().minimize()}
          className="w-8 h-8"
        >
          <HugeiconsIcon icon={MinusSignIcon} size={buttonSize} />
        </Button>
        <Button
          variant="destructive"
          onMouseDown={(event) => event.stopPropagation()}
          onClick={() => getCurrentWindow().close()}
          className="w-8 h-8"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={buttonSize} />
        </Button>
      </ButtonGroup>
    </div>
  );
};

const PinButton = ({
  isPinned,
  togglePin,
}: {
  isPinned: boolean
  togglePin: () => void
}) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="secondary"
          onMouseDown={(event) => event.stopPropagation()}
          onClick={togglePin}
          className="w-8 h-8"
        >
          <div className="relative w-5 h-5">
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-300
                ${isPinned ? "opacity-0 rotate-90" : "opacity-100 rotate-0"}`}
            >
              <HugeiconsIcon icon={PinIcon} size={buttonSize} />
            </div>

            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-300
                ${isPinned ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`}
            >
              <HugeiconsIcon icon={PinOffIcon} size={buttonSize} />
            </div>
          </div>
        </Button>
      </TooltipTrigger>

      <TooltipContent>
        {isPinned ? "Unpin window" : "Pin window"}
      </TooltipContent>
    </Tooltip>
  )
}

export default Titlebar;
