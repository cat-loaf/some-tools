import PageMotion from "@/components/motionDivPresets";
import { CounterList, Counter } from "@/components/counter";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon, Delete02Icon } from "@hugeicons/core-free-icons";
import { useAppState } from "@/AppState";
import { useState } from "react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const Counters = () => {
  const counters = useAppState((state) => state.counters);
  const setCounterValue = useAppState((state) => state.setCounterValue);
  const setCounterName = useAppState((state) => state.renameCounter);
  const removeCounter = useAppState((state) => state.removeCounter);
  const addCounter = useAppState((state) => state.addCounter);
  const AddButton = ({ className }: { className?: string }) => (
    <Button onClick={addCounter} variant="outline" className={className}>
      <HugeiconsIcon icon={PlusSignIcon} /> Add Counter
    </Button>
  );
  return (
    <PageMotion className="py-4 h-full">
      {counters.length === 0 ? (
        <div className="text-center h-[75%] flex flex-col items-center justify-center">
          <h1 className="text-2xl font-semibold">No counters yet.</h1>
          <p className="text-muted-foreground font-light mb-2">Add a counter to get started.</p>
          <AddButton />
        </div>
      ) : null}
      <CounterList>
        {counters.map((counter) => (
          <Counter
            key={counter.id}
            name={counter.name}
            value={counter.value}
            setValue={(value) => setCounterValue(counter.id, value)}
            setNameValue={(name) => setCounterName(counter.id, name)}
            removeCounter={() => removeCounter(counter.id)}
          />
        ))}
      </CounterList>
      {counters.length > 0 && <><FABAddCounter /><FABDeleteAllCounters /></>}
    </PageMotion>
  );
}

const FABAddCounter = () => {
  const addCounter = useAppState((state) => state.addCounter);
  return (
    <div className="fixed bottom-13 right-2">
      <Button
        variant="secondary"
        size="icon-lg"
        className="rounded-full opacity-60 hover:opacity-100 focus:opacity-100 transition-opacity"
        onClick={addCounter}
      >
        <HugeiconsIcon icon={PlusSignIcon} />
      </Button>
    </div>
  )
}

const FABDeleteAllCounters = () => {
  const clearCounters = useAppState((state) => state.removeAllCounters);

  const button = (
    <Button
      variant="destructive"
      size="icon-lg"
      className="rounded-full opacity-60 hover:opacity-100 focus:opacity-100 transition-opacity"
    >
      <HugeiconsIcon icon={Delete02Icon} />
    </Button>
  )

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
          <AlertDialogTitle>Delete counters?</AlertDialogTitle>
          <AlertDialogDescription>
            This will delete <strong>all counters</strong>.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={clearCounters}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default Counters