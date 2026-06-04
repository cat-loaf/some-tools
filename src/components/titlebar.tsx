import { Cancel01Icon, MinusSignIcon, PinIcon, PinOffIcon, Settings01Icon, OneSquareIcon, Home07Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";

const Titlebar = () => {
  const buttonSize = 20;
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

        <Tabs defaultValue="home" value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="settings"><HugeiconsIcon icon={Settings01Icon} /></TabsTrigger>
            <TabsTrigger value="home"><HugeiconsIcon icon={Home07Icon} />Home</TabsTrigger>
            <TabsTrigger value="counters"><HugeiconsIcon icon={OneSquareIcon} />Counters</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div data-tauri-drag-region className="flex-1 h-full" />

      <Button
        variant="secondary"
        onMouseDown={(event) => event.stopPropagation()}
        onClick={togglePin}
        className="mr-1 w-8 h-8"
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
        {/* <HugeiconsIcon icon={isPinned ? PinOffIcon : PinIcon} size={buttonSize} /> */}
      </Button>

      <Button
        variant="secondary"
        onMouseDown={(event) => event.stopPropagation()}
        onClick={() => getCurrentWindow().minimize()}
        className="mr-1 w-8 h-8"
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

      {/* <NavigationMenu className="pb-1">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Item One</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink>Link</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu> */}
    </div>
  );
};

export default Titlebar;
