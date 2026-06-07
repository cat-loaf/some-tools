import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { HugeiconsIcon } from "@hugeicons/react";
import { type LucideIcon } from "lucide-react";

type ToolIcon =
  | { type: "huge"; icon: any }
  | { type: "lucide"; icon: LucideIcon };

type ToolItemProps = {
  name: string;
  description: string;
  icon: ToolIcon;
  onOpen: () => void;
};

export const ToolListItem = ({
  name,
  description,
  icon,
  onOpen,
}: ToolItemProps) => {
  return (
    <Card
      className="
        flex items-center justify-between
        gap-4 p-4
        hover:bg-muted/60
        transition-colors
        cursor-pointer
      "
      onClick={onOpen}
    >
      {/* Left: icon */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="shrink-0 flex items-center justify-center w-10 h-10 rounded-md bg-muted">
          {icon.type === "lucide" ? (
            <icon.icon className="w-5 h-5" />
          ) : (
            <HugeiconsIcon icon={icon.icon} size={20} />
          )}
        </div>

        {/* Middle: text */}
        <div className="min-w-0">
          <div className="font-medium leading-tight truncate">
            {name}
          </div>
          <div className="text-sm text-muted-foreground truncate">
            {description}
          </div>
        </div>
      </div>

      {/* Right: action */}
      <Button
        variant="secondary"
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
      >
        Open
      </Button>
    </Card>
  );
};

export const ToolList = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col gap-3 w-full max-w-3xl mx-auto">
      {children}
    </div>
  );
}; 