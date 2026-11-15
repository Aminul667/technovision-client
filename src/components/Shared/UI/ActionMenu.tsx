import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type LucideIcon, MoreVertical } from "lucide-react";
import Link from "next/link";

export type TAction = {
  icon: LucideIcon;
  label: string;
  /** Navigation target. When set, the item renders as a link so it supports
   *  right-click → "Open in new tab". Takes precedence over onClick. */
  href?: string;
  onClick?: () => void;
  color?: string;
};

const ActionMenu = ({ actions }: { actions: TAction[] }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="p-1 hover:bg-muted rounded transition-colors">
          <MoreVertical className="w-4 h-4 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {actions.map((action) => {
          const content = (
            <>
              <action.icon
                className={`w-4 h-4 mr-2 ${action.color || "text-foreground"}`}
              />
              <span className={action.color || "text-foreground"}>
                {action.label}
              </span>
            </>
          );

          return (
            <DropdownMenuItem
              key={action.label}
              asChild={!!action.href}
              onClick={action.href ? undefined : action.onClick}
              className={`cursor-pointer ${action.color || "text-foreground"}`}
            >
              {action.href ? <Link href={action.href}>{content}</Link> : content}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ActionMenu;