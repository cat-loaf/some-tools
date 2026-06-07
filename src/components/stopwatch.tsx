import { useEffect, useState } from "react";
import type { Stopwatch as StopwatchState } from "@/AppState";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ButtonGroup } from "./ui/button-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Delete02Icon,
  PauseIcon,
  PlayIcon,
  StopWatchIcon,
} from "@hugeicons/core-free-icons";

const formatElapsedTime = (elapsedMs: number) => {
  const safeElapsedMs = Math.max(0, Math.floor(elapsedMs));
  const totalSeconds = Math.floor(safeElapsedMs / 1000);
  const centiseconds = Math.floor((safeElapsedMs % 1000) / 10);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
  }

  return `${minutes}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
};

const getDisplayElapsedMs = (stopwatch: StopwatchState, now: number) => {
  if (stopwatch.startedAt === null) {
    return stopwatch.elapsedMs;
  }

  return stopwatch.elapsedMs + now - stopwatch.startedAt;
};

const Stopwatch = ({
  stopwatch,
  setNameValue,
  startStopwatch,
  pauseStopwatch,
  resetStopwatch,
  removeStopwatch,
  className,
}: {
  stopwatch: StopwatchState;
  setNameValue: (name: string) => void;
  startStopwatch: () => void;
  pauseStopwatch: () => void;
  resetStopwatch: () => void;
  removeStopwatch: () => void;
  className?: string;
}) => {
  const [now, setNow] = useState(Date.now());
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInputValue, setNameInputValue] = useState(stopwatch.name);
  const isRunning = stopwatch.startedAt !== null;
  const elapsedMs = getDisplayElapsedMs(stopwatch, now);

  useEffect(() => {
    setNameInputValue(stopwatch.name);
  }, [stopwatch.name]);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 50);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  const saveName = () => {
    const trimmed = nameInputValue.trim();
    setNameValue(trimmed === "" ? stopwatch.name : trimmed);
    setIsEditingName(false);
  };

  const cancelNameEdit = () => {
    setNameInputValue(stopwatch.name);
    setIsEditingName(false);
  };

  return (
    <Card
      size="sm"
      className={`relative gap-1! w-32 h-32 px-0! py-1.5! justify-between ${className} `}
      tabIndex={0}
    >
      <CardHeader className="mb-0">
        {isEditingName ? (
          <input
            autoFocus
            type="text"
            value={nameInputValue}
            onChange={(e) => setNameInputValue(e.target.value)}
            onBlur={saveName}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                saveName();
              }

              if (e.key === "Escape") {
                cancelNameEdit();
              }
            }}
            className="w-full text-center text-[clamp(0.8rem,1.8vw,1rem)] leading-none bg-transparent border-0 outline-none"
          />
        ) : (
          <CardTitle
            className="text-center text-[clamp(0.8rem,1.8vw,1rem)] leading-none"
            onClick={() => setIsEditingName(true)}
          >
            {stopwatch.name}
          </CardTitle>
        )}
      </CardHeader>

      <CardContent className="text-center overflow-hidden px-2!">
        <div className="text-xl font-bold tabular-nums">
          {formatElapsedTime(elapsedMs)}
        </div>
        <div className="mt-1 text-xs text-muted-foreground">
          {isRunning ? "Running" : "Paused"}
        </div>
      </CardContent>

      <CardFooter className="pt-0! justify-center">
        <ButtonGroup>
          <Button
            variant="secondary"
            size="icon"
            onClick={isRunning ? pauseStopwatch : startStopwatch}
          >
            <HugeiconsIcon icon={isRunning ? PauseIcon : PlayIcon} />
          </Button>

          <ResetButton onReset={resetStopwatch} />
        </ButtonGroup>
        <span className="absolute top-0 right-0">
          <DeleteButton onDelete={removeStopwatch} />
        </span>
      </CardFooter>
    </Card>
  );
};

const StopwatchList = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={`space-y-3 flex flex-wrap gap-3 justify-center ${className}`}>
      {children}
    </div>
  );
};

const DeleteButton = ({ onDelete }: { onDelete: () => void }) => {
  return (
    <div className=" absolute top-0 right-0 opacity-0 hover:opacity-100 focus:opacity-100 transition-opacity z-50">
      <Button
        variant="link"
        size="icon"
        onClick={onDelete}
        className="text-destructive"
      >
        <HugeiconsIcon icon={Delete02Icon} />
      </Button>
    </div>
  );
};

const ResetButton = ({ onReset }: { onReset: () => void }) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="destructive" size="icon" onClick={onReset}>
          <HugeiconsIcon icon={StopWatchIcon} />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Reset</p>
      </TooltipContent>
    </Tooltip>
  );
};

export { Stopwatch, StopwatchList };
