import PageMotion from "@/components/motionDivPresets";
import { CounterList, Counter } from "@/components/counter";
import type { Counter as CounterType } from "@/AppState";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon } from "@hugeicons/core-free-icons";

const Counters = ({ counters }: { counters?: CounterType[] }) => {
  return (
    <PageMotion className="py-4 h-full">
      {!counters || counters.length === 0 ? (
        <div className="text-center h-[75%] flex flex-col items-center justify-center">
          <h1 className="text-2xl font-semibold">No counters yet.</h1>
          <p className="text-muted-foreground font-light">Add a counter to get started.</p>
        </div>
      ) : null}
      <CounterList>
        {counters?.map((counter) => (
          <Counter key={counter.id} name={counter.name} value={counter.value} />
        ))}
      </CounterList>
      <FABAddCounter />
    </PageMotion>
  );
}

const FABAddCounter = () => {
  // floating action button, bottom right, add counter

  return (
    <div className="fixed bottom-4 right-4">
      <Button variant="outline" size="icon-lg" className="rounded-full"><HugeiconsIcon icon={PlusSignIcon} /></Button>
    </div>
  )
}


export default Counters