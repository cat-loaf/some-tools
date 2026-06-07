import { useEffect, useState } from "react";
import type { Timer as TimerState } from "@/AppState";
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
  ResetPasswordIcon,
} from "@hugeicons/core-free-icons";

const formatTime = (totalSeconds: number) => {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
};

const parseTimeInput = (value: string) => {
  const parts = value
    .trim()
    .split(":")
    .map((part) => Number(part));

  if (parts.length === 1 && Number.isFinite(parts[0])) {
    return Math.max(1, Math.floor(parts[0] * 60));
  }

  if (parts.length === 2 && parts.every(Number.isFinite)) {
    const [minutes, seconds] = parts;
    return Math.max(1, Math.floor(minutes * 60 + seconds));
  }

  if (parts.length === 3 && parts.every(Number.isFinite)) {
    const [hours, minutes, seconds] = parts;
    return Math.max(1, Math.floor(hours * 3600 + minutes * 60 + seconds));
  }

  return null;
};

const getDisplayRemaining = (timer: TimerState, now: number) => {
  if (timer.startedAt === null) {
    return timer.remainingSeconds;
  }

  const elapsedSeconds = Math.floor((now - timer.startedAt) / 1000);
  return Math.max(0, timer.remainingSeconds - elapsedSeconds);
};

const Timer = ({
  timer,
  setNameValue,
  setDuration,
  startTimer,
  pauseTimer,
  resetTimer,
  removeTimer,
  className,
}: {
  timer: TimerState;
  setNameValue: (name: string) => void;
  setDuration: (durationSeconds: number) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  removeTimer: () => void;
  className?: string;
}) => {
  const [now, setNow] = useState(Date.now());
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInputValue, setNameInputValue] = useState(timer.name);
  const [isEditingDuration, setIsEditingDuration] = useState(false);
  const [durationInputValue, setDurationInputValue] = useState(
    formatTime(timer.durationSeconds),
  );
  const isRunning = timer.startedAt !== null;
  const remainingSeconds = getDisplayRemaining(timer, now);

  useEffect(() => {
    setNameInputValue(timer.name);
  }, [timer.name]);

  useEffect(() => {
    setDurationInputValue(formatTime(timer.durationSeconds));
  }, [timer.durationSeconds]);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 250);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (isRunning && remainingSeconds <= 0) {
      pauseTimer();
    }
  }, [isRunning, pauseTimer, remainingSeconds]);

  const saveName = () => {
    const trimmed = nameInputValue.trim();
    setNameValue(trimmed === "" ? timer.name : trimmed);
    setIsEditingName(false);
  };

  const cancelNameEdit = () => {
    setNameInputValue(timer.name);
    setIsEditingName(false);
  };

  const saveDuration = () => {
    const nextDuration = parseTimeInput(durationInputValue);

    if (nextDuration !== null) {
      setDuration(nextDuration);
    }

    setIsEditingDuration(false);
  };

  const cancelDurationEdit = () => {
    setDurationInputValue(formatTime(timer.durationSeconds));
    setIsEditingDuration(false);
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
            {timer.name}
          </CardTitle>
        )}
      </CardHeader>

      <CardContent className="text-center overflow-hidden px-2!">
        <div className="text-xl font-bold tabular-nums">
          {formatTime(remainingSeconds)}
        </div>
        {isEditingDuration ? (
          <input
            autoFocus
            type="text"
            inputMode="numeric"
            value={durationInputValue}
            onFocus={(e) => e.target.select()}
            onChange={(e) => setDurationInputValue(e.target.value)}
            onBlur={saveDuration}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                saveDuration();
              }

              if (e.key === "Escape") {
                cancelDurationEdit();
              }
            }}
            className="mt-1 w-full text-center text-xs text-muted-foreground bg-transparent border-0 outline-none"
          />
        ) : (
          <button
            type="button"
            className="mt-1 w-full text-center text-xs text-muted-foreground cursor-pointer"
            onClick={() => {
              setDurationInputValue(formatTime(timer.durationSeconds));
              setIsEditingDuration(true);
            }}
          >
            {formatTime(timer.durationSeconds)}
          </button>
        )}
      </CardContent>

      <CardFooter className="pt-0! justify-center">
        <ButtonGroup>
          <Button
            variant="secondary"
            size="icon"
            onClick={isRunning ? pauseTimer : startTimer}
            disabled={timer.durationSeconds <= 0}
          >
            <HugeiconsIcon icon={isRunning ? PauseIcon : PlayIcon} />
          </Button>

          <ResetButton onReset={resetTimer} />
        </ButtonGroup>
        <span className="absolute top-0 right-0">
          <DeleteButton onDelete={removeTimer} />
        </span>
      </CardFooter>
    </Card>
  );
};

const TimerList = ({ children, className }: { children: React.ReactNode; className?: string }) => {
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
          <HugeiconsIcon icon={ResetPasswordIcon} />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Reset</p>
      </TooltipContent>
    </Tooltip>
  );
};

export { Timer, TimerList };
