import PageMotion from "@/components/motionDivPresets";
import { StopwatchList, Stopwatch } from "@/components/stopwatch";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon, Delete02Icon } from "@hugeicons/core-free-icons";
import { useAppState } from "@/AppState";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const Stopwatches = () => {
  const stopwatches = useAppState((state) => state.stopwatches);
  const setStopwatchName = useAppState((state) => state.renameStopwatch);
  const startStopwatch = useAppState((state) => state.startStopwatch);
  const pauseStopwatch = useAppState((state) => state.pauseStopwatch);
  const resetStopwatch = useAppState((state) => state.resetStopwatch);
  const removeStopwatch = useAppState((state) => state.removeStopwatch);
  const addStopwatch = useAppState((state) => state.addStopwatch);
  const AddButton = ({ className }: { className?: string }) => (
    <Button onClick={addStopwatch} variant="outline" className={className}>
      <HugeiconsIcon icon={PlusSignIcon} /> Add Stopwatch
    </Button>
  );

  return (
    <PageMotion className="py-4 h-full">
      {stopwatches.length === 0 ? (
        <div className="text-center h-[75%] flex flex-col items-center justify-center">
          <h1 className="text-2xl font-semibold">No stopwatches yet.</h1>
          <p className="text-muted-foreground font-light mb-2">Add a stopwatch to get started.</p>
          <AddButton />
        </div>
      ) : null}
      <StopwatchList>
        {stopwatches.map((stopwatch) => (
          <Stopwatch
            key={stopwatch.id}
            stopwatch={stopwatch}
            setNameValue={(name) => setStopwatchName(stopwatch.id, name)}
            startStopwatch={() => startStopwatch(stopwatch.id)}
            pauseStopwatch={() => pauseStopwatch(stopwatch.id)}
            resetStopwatch={() => resetStopwatch(stopwatch.id)}
            removeStopwatch={() => removeStopwatch(stopwatch.id)}
          />
        ))}
      </StopwatchList>
      {stopwatches.length > 0 && <><FABAddStopwatch /><FABDeleteAllStopwatches /></>}
    </PageMotion>
  );
};

const FABAddStopwatch = () => {
  const addStopwatch = useAppState((state) => state.addStopwatch);
  return (
    <div className="fixed bottom-13 right-2">
      <Button
        variant="secondary"
        size="icon-lg"
        className="rounded-full opacity-60 hover:opacity-100 focus:opacity-100 transition-opacity"
        onClick={addStopwatch}
      >
        <HugeiconsIcon icon={PlusSignIcon} />
      </Button>
    </div>
  );
};

const FABDeleteAllStopwatches = () => {
  const clearStopwatches = useAppState((state) => state.removeAllStopwatches);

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
          <AlertDialogTitle>Delete stopwatches?</AlertDialogTitle>
          <AlertDialogDescription>
            This will delete <strong>all stopwatches</strong>.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={clearStopwatches}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default Stopwatches;
