import PageMotion from "@/components/motionDivPresets";
import { TimerList, Timer } from "@/components/timer";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon, Delete02Icon } from "@hugeicons/core-free-icons";
import { useAppState } from "@/AppState";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const Timers = () => {
  const timers = useAppState((state) => state.timers);
  const setTimerName = useAppState((state) => state.renameTimer);
  const setTimerDuration = useAppState((state) => state.setTimerDuration);
  const startTimer = useAppState((state) => state.startTimer);
  const pauseTimer = useAppState((state) => state.pauseTimer);
  const resetTimer = useAppState((state) => state.resetTimer);
  const removeTimer = useAppState((state) => state.removeTimer);
  const addTimer = useAppState((state) => state.addTimer);
  const AddButton = ({ className }: { className?: string }) => (
    <Button onClick={addTimer} variant="outline" className={className}>
      <HugeiconsIcon icon={PlusSignIcon} /> Add Timer
    </Button>
  );

  return (
    <PageMotion className="py-4 h-full">
      {timers.length === 0 ? (
        <div className="text-center h-[75%] flex flex-col items-center justify-center">
          <h1 className="text-2xl font-semibold">No timers yet.</h1>
          <p className="text-muted-foreground font-light mb-2">Add a timer to get started.</p>
          <AddButton />
        </div>
      ) : null}
      <TimerList>
        {timers.map((timer) => (
          <Timer
            key={timer.id}
            timer={timer}
            setNameValue={(name) => setTimerName(timer.id, name)}
            setDuration={(durationSeconds) => setTimerDuration(timer.id, durationSeconds)}
            startTimer={() => startTimer(timer.id)}
            pauseTimer={() => pauseTimer(timer.id)}
            resetTimer={() => resetTimer(timer.id)}
            removeTimer={() => removeTimer(timer.id)}
          />
        ))}
      </TimerList>
      {timers.length > 0 && <><FABAddTimer /><FABDeleteAllTimers /></>}
    </PageMotion>
  );
};

const FABAddTimer = () => {
  const addTimer = useAppState((state) => state.addTimer);
  return (
    <div className="fixed bottom-13 right-2">
      <Button
        variant="secondary"
        size="icon-lg"
        className="rounded-full opacity-60 hover:opacity-100 focus:opacity-100 transition-opacity"
        onClick={addTimer}
      >
        <HugeiconsIcon icon={PlusSignIcon} />
      </Button>
    </div>
  );
};

const FABDeleteAllTimers = () => {
  const clearTimers = useAppState((state) => state.removeAllTimers);

  const button = (
    <Button
      variant="destructive"
      size="icon-lg"
      className="rounded-full opacity-60 hover:opacity-100 focus:opacity-100 transition-opacity"
    >
      <HugeiconsIcon icon={Delete02Icon} />
    </Button>
  );

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild className="fixed bottom-3 right-2">
        {button}
      </AlertDialogTrigger>
      <AlertDialogContent size="sm" className="dark">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <HugeiconsIcon icon={Delete02Icon} />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete timers?</AlertDialogTitle>
          <AlertDialogDescription>
            This will delete <strong>all timers</strong>.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={clearTimers}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default Timers;
