import { useState } from "react";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon, MinusSignIcon, EqualSignIcon, Delete02Icon } from "@hugeicons/core-free-icons";
import { ButtonGroup } from "./ui/button-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

const Counter = ({
  name = "Counter",
  value,
  setValue,
  setNameValue,
  removeCounter,
  className,
}: {
  name?: string;
  value?: number;
  setValue?: (value: number) => void;
  setNameValue?: (name: string) => void;
  removeCounter?: () => void;
  className?: string;
}) => {
  const [localValue, setLocalValue] = useState(0);
  const currentValue = value ?? localValue;
  const updateValue = setValue ?? setLocalValue;

  const [isEditingNum, setIsEditingNum] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInputValue, setNameInputValue] = useState(name);


  const saveValue = () => {
    const trimmed = inputValue.trim();

    if (trimmed === "") {
      updateValue(0);
    } else {
      const num = Number(trimmed);
      updateValue(Number.isNaN(num) ? currentValue : num);
    }

    setIsEditingNum(false);
  };

  const cancelEdit = () => {
    setInputValue(currentValue === 0 ? "" : String(currentValue));
    setIsEditingNum(false);
  };

  const saveName = () => {
    const trimmed = nameInputValue.trim();
    setNameValue?.(trimmed === "" ? name : trimmed);
    setIsEditingName(false);
  }
  const cancelNameEdit = () => {
    setNameInputValue(name);
    setIsEditingName(false);
  }



  return (
    <Card
      size="sm"
      className={`relative gap-1! w-32 h-32 px-0! py-2! justify-between ${className} `}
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
          <CardTitle className="text-center text-[clamp(0.8rem,1.8vw,1rem)] leading-none" onClick={() => setIsEditingName(true)}>
            {name}
          </CardTitle>
        )}
      </CardHeader>

      <CardContent className="text-2xl font-bold text-center overflow-hidden">
        {isEditingNum ? (
          <input
            autoFocus
            type="text"
            inputMode="numeric"
            value={inputValue}
            placeholder={currentValue === 0 ? "0" : undefined}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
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
              setInputValue(currentValue === 0 ? "" : String(currentValue));
              setIsEditingNum(true);
            }}
          >
            {currentValue}
          </button>
        )}
      </CardContent>

      <CardFooter className="pt-0! justify-center">
        <ButtonGroup className="">
          <Button
            variant="secondary"
            onClick={() => updateValue(currentValue - 1)}
          >
            <HugeiconsIcon icon={MinusSignIcon} />
          </Button>

          <ResetButton onReset={() => updateValue(0)} />

          <Button
            variant="secondary"
            onClick={() => updateValue(currentValue + 1)}
          >
            <HugeiconsIcon icon={PlusSignIcon} />
          </Button>
        </ButtonGroup>
        <span className="absolute top-0 right-0">
          <DeleteButton onDelete={() => removeCounter?.()} />
        </span>
      </CardFooter>
    </Card>
  );
};

const CounterList = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={`space-y-4 flex flex-wrap gap-4 justify-center ${className}`}>
      {children}
    </div>
  )
}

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
  )
}

// not the same as delete button, this is for resetting the counter to 0 without deleting it
const ResetButton = ({ onReset }: { onReset: () => void }) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="destructive" size="icon" onClick={onReset}>
          <HugeiconsIcon icon={EqualSignIcon} />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Reset</p>
      </TooltipContent>
    </Tooltip>
  )
}

export { Counter, CounterList }