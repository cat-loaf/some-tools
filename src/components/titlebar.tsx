import { Cancel01Icon, MinusSignIcon, PinIcon, PinOffIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { LogicalSize } from "@tauri-apps/api/dpi";
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabSeparator } from "@/components/ui/tabs";
import { useLocation, useNavigate } from "react-router-dom";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { useAppState } from "@/AppState";
import { routes } from "@/Routes";

const buttonSize = 20;

const getTabKeyForPath = (pathname: string) =>
  pathname.startsWith("/auth")
    ? "auth"
    : Object.entries(routes).find(([, tab]) => tab.loc === pathname)?.[0] ?? null;

const Titlebar = () => {
  const isPinned = useAppState((state) => state.alwaysOnTop);
  const savedActiveTab = useAppState((state) => state.activeTab);
  const hasHydrated = useAppState((state) => state.hasHydrated);
  const setAlwaysOnTop = useAppState((state) => state.setAlwaysOnTop);
  const setActiveTab = useAppState((state) => state.setActiveTab);
  const setWindowSize = useAppState((state) => state.setWindowSize);
  const location = useLocation();
  const navigate = useNavigate();
  const activeTab = getTabKeyForPath(location.pathname);

  const togglePin = async () => {
    const window = await getCurrentWindow();
    const nextIsPinned = !isPinned;
    await window.setAlwaysOnTop(nextIsPinned);
    setAlwaysOnTop(nextIsPinned);
  }

  const handleTabChange = (value: string) => {
    const tab = routes[value];

    if (tab) {
      setActiveTab(value);
      navigate(tab.loc);
    }
  }

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    void getCurrentWindow().setAlwaysOnTop(isPinned);
  }, [hasHydrated, isPinned]);

  useEffect(() => {
    if (!hasHydrated || activeTab !== null) {
      return;
    }

    const fallbackTab = Object.keys(routes)[0];
    const tab = routes[savedActiveTab] ?? routes[fallbackTab];

    if (tab) {
      navigate(tab.loc, { replace: true });
    }
  }, [activeTab, hasHydrated, navigate, savedActiveTab]);

  useEffect(() => {
    if (!hasHydrated || activeTab === null || activeTab === savedActiveTab) {
      return;
    }

    setActiveTab(activeTab);
  }, [activeTab, hasHydrated, savedActiveTab, setActiveTab]);

  useEffect(() => {
    if (!hasHydrated || activeTab === null) {
      return;
    }

    const tab = routes[activeTab];

    if (!tab || tab.width === undefined || tab.height === undefined) {
      return;
    }

    void getCurrentWindow().setSize(new LogicalSize(tab.width, tab.height));
  }, [activeTab, hasHydrated]);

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

  const isFirstTabAfterHome = activeTab === Object.keys(routes)[2];
  const isHomeTab = activeTab === "home";
  const titleMarginClass = "transition-all " + (isHomeTab ? "ml-1 mr-0"
    : isFirstTabAfterHome ? "ml-0 mr-1"
      : "");

  return (
    <div
      className="font-garet titlebar font-bold flex justify-between h-10 items-center bg-[#181818] text-white select-none border-b px-1 "
      data-tauri-drag-region>
      <div data-tauri-drag-region className="sm:pr-4 flex items-center gap-2 text-xs ml-1" >
        <img src="/icon-transparent.png" alt="Icon" className="aspect-square w-6 h-6 select-none pointer-events-none" />
        <span className="hidden sm:block">Kat's Tools</span>
      </div>

      {/* <div data-tauri-drag-region className="flex-1 h-full" /> */}

      <Tabs value={activeTab ?? undefined} onValueChange={handleTabChange}>
        <TabsList >
          {Object.entries(routes).map(([key, tab]) => {
            const Icon = tab.icon;
            return (
              <>
                <TabsTrigger key={key} value={key}>
                  {/* switch based on icon type */}
                  {Icon.type === "lucide" ? (
                    <Icon.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : Icon.type === "huge" ? (
                    <HugeiconsIcon icon={Icon.icon} size={18} />
                  ) : (
                    Icon.icon
                  )}
                  {tab.name && <span className="hidden sm:block">{tab.name}</span>}
                </TabsTrigger>
                {tab === routes.home && <TabSeparator className={titleMarginClass} />}
              </>
            );
          })}
        </TabsList>
      </Tabs>

      {/* <div data-tauri-drag-region className="flex-1 h-full" /> */}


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
