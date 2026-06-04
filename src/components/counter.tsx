import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon, MinusSignIcon, EqualSignIcon } from "@hugeicons/core-free-icons";

const Counter = ({
  name = "Counter",
  value,
  setValue,
  className,
}: {
  name?: string;
  value?: number;
  setValue?: (value: number) => void;
  className?: string;
}) => {
  if (value === undefined || setValue === undefined) {
    const [localValue, setLocalValue] = useState(0);
    value = localValue;
    setValue = setLocalValue;
  }

  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    if (!isEditing) {
      setInputValue(value === 0 ? "" : String(value));
    }
  }, [value, isEditing]);

  const saveValue = () => {
    const trimmed = inputValue.trim();

    if (trimmed === "") {
      setValue(0);
    } else {
      const num = Number(trimmed);
      setValue(Number.isNaN(num) ? value : num);
    }

    setIsEditing(false);
  };

  const cancelEdit = () => {
    setInputValue(value === 0 ? "" : String(value));
    setIsEditing(false);
  };

  return (
    <Card
      size="sm"
      className={`gap-1! w-32 h-32 p-0! justify-center ${className}`}
    >
      <CardHeader className="mb-0">
        <CardTitle className="text-center text-lg">{name}</CardTitle>
      </CardHeader>

      <CardContent className="text-2xl font-bold text-center overflow-hidden">
        {isEditing ? (
          <input
            autoFocus
            type="text"
            inputMode="numeric"
            value={inputValue}
            placeholder={value === 0 ? "0" : undefined}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              // Optional: restrict to integers and negatives
              const v = e.target.value;
              if (/^-?\d*$/.test(v)) {
                setInputValue(v);
              }
            }}
            onBlur={saveValue}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                saveValue();
              }

              if (e.key === "Escape") {
                cancelEdit();
              }
            }}
            className="
              w-full
              text-center
              bg-transparent
              border-0
              outline-none
              appearance-none
              [-moz-appearance:textfield]
            "
          />
        ) : (
          <button
            type="button"
            className="cursor-pointer w-full text-center"
            onClick={() => {
              setInputValue(value === 0 ? "" : String(value));
              setIsEditing(true);
            }}
          >
            {value}
          </button>
        )}
      </CardContent>

      <CardFooter className="grid grid-cols-3 gap-0.5">
        <Button
          variant="secondary"
          onClick={() => setValue(value - 1)}
        >
          <HugeiconsIcon icon={MinusSignIcon} />
        </Button>

        <Button
          variant="destructive"
          onClick={() => setValue(0)}
        >
          <HugeiconsIcon icon={EqualSignIcon} />
        </Button>

        <Button
          variant="secondary"
          onClick={() => setValue(value + 1)}
        >
          <HugeiconsIcon icon={PlusSignIcon} />
        </Button>
      </CardFooter>
    </Card>
  );
};

const CounterList = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="space-y-4 flex flex-wrap gap-4 justify-center">
      {children}
    </div>
  )
}

export { Counter, CounterList }