import { HugeiconsIcon } from "@hugeicons/react";
import type { LucideIcon } from "lucide-react";

export function renderIcon(iconIn: MultiIcon) {
  switch (iconIn.type) {
    case "lucide":
      return <iconIn.icon className="w-4 h-4 sm:w-5 sm:h-5" />;
    case "huge":
      return <HugeiconsIcon icon={iconIn.icon} />;
    case "custom":
      return iconIn.icon;
    default:
      return <img src="" alt="No Icon" />;
  }
}

export type MultiIcon =
  | { type: "lucide"; icon: LucideIcon }
  | { type: "huge"; icon: any }
  | { type: "custom"; icon: React.ReactNode };
