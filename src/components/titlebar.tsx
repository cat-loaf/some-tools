import { Cancel01Icon, MinusSignIcon, PinIcon, PinOffIcon, Settings01Icon, OneSquareIcon, Home07Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { LogicalSize } from "@tauri-apps/api/dpi";
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

const buttonSize = 20;

const Titlebar = () => {
  const [isPinned, setIsPinned] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const navigate = useNavigate();

  const togglePin = async () => {
    const window = await getCurrentWindow();
    if (isPinned) {
      await window.setAlwaysOnTop(false);
    } else {
      await window.setAlwaysOnTop(true);
    }
    setIsPinned(!isPinned);
  }

  const tabs = {
    settings: { width: 30, height: 30, name: "", icon: Settings01Icon, loc: "/settings" },
    home: { width: 60, height: 30, name: "Home", icon: Home07Icon, loc: "/" },
    counters: { width: 480, height: 210, name: "Counters", icon: OneSquareIcon, loc: "/counters" },
  }

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    // set window minimum size based on tab
    const tab = tabs[value as keyof typeof tabs];
    if (tab) {
      getCurrentWindow().setMinSize(new LogicalSize(tab.width, tab.height));
      // if the new tab is smaller than the current window size, resize to fit
      // check width and height separately
      getCurrentWindow().innerSize().then(size => {
        const newWidth = Math.max(size.width, tab.width);
        const newHeight = Math.max(size.height, tab.height);
        getCurrentWindow().setSize(new LogicalSize(newWidth, newHeight));
      });
    }
  }

  // sync on mount to get real initial state
  useState(() => {
    const syncPinState = async () => {
      const window = await getCurrentWindow();
      const alwaysOnTop = await window.isAlwaysOnTop();
      setIsPinned(alwaysOnTop);
    }
    void syncPinState();
  });

  useEffect(() => {
    // use router to change page url based on active tab
    navigate(`/${activeTab === "home" ? "" : activeTab}`);
  }, [activeTab, navigate]);

  return (
    <div
      className="font-garet titlebar font-bold flex h-10 items-center bg-[#181818] text-white select-none border-b px-1"
    >
      <div className="text-xs font-medium flex flex-column items-center gap-2 ml-1">
        <div data-tauri-drag-region className="pr-4 flex items-center gap-2 ">
          <img src="/icon-transparent.png" alt="Icon" className="w-6 h-6 select-none pointer-events-none" />
          Kat's Tools
        </div>

        <Tabs defaultValue="home" value={activeTab} onValueChange={handleTabChange}>
          <TabsList>
            {Object.entries(tabs).map(([key, tab]) => (
              <TabsTrigger key={key} value={key}>
                <HugeiconsIcon icon={tab.icon} size={buttonSize} />
                {tab.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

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
