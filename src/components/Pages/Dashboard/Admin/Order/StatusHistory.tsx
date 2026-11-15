import { TOrderStatus, TStatusHistoryEntry } from "@/types/order.type";
import { Bot, ShieldCheck, User as UserIcon } from "lucide-react";

const STATUS_LABEL: Record<TOrderStatus, string> = {
  PENDING: "Pending",
  PAID: "Paid",
  SHIPPED: "Shipped",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded",
};

const STATUS_DOT: Record<TOrderStatus, string> = {
  PENDING: "bg-warning",
  PAID: "bg-success",
  SHIPPED: "bg-primary",
  COMPLETED: "bg-primary",
  CANCELLED: "bg-destructive",
  REFUNDED: "bg-muted-foreground/60",
};

const ACTOR = {
  ADMIN: { label: "Admin", icon: ShieldCheck },
  CUSTOMER: { label: "Customer", icon: UserIcon },
  SYSTEM: { label: "Automatic", icon: Bot },
} as const;

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

/** Read-only log of status changes, newest first. */
const StatusHistory = ({ entries }: { entries?: TStatusHistoryEntry[] }) => {
  const list = [...(entries ?? [])].reverse();

  if (list.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No status changes recorded. Changes made before history tracking was
        added aren&apos;t shown.
      </p>
    );
  }

  return (
    <ol className="relative space-y-4 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-border">
      {list.map((e, i) => {
        const actor = ACTOR[e.by.type];
        const ActorIcon = actor.icon;
        return (
          <li key={`${e.at}-${i}`} className="relative flex gap-3 pl-0">
            <span
              className={`relative z-10 mt-1.5 size-[11px] shrink-0 rounded-full ring-2 ring-card ${STATUS_DOT[e.to]}`}
            />
            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground">
                  {e.from === null ? (
                    "Order placed"
                  ) : (
                    <>
                      {STATUS_LABEL[e.from]}{" "}
                      <span className="text-muted-foreground font-normal">→</span>{" "}
                      {STATUS_LABEL[e.to]}
                    </>
                  )}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ActorIcon className="size-3.5 shrink-0" />
                  <span className="text-foreground font-medium">{e.by.name}</span>
                  <span>· {actor.label}</span>
                </p>
              </div>
              <time
                dateTime={e.at}
                className="text-xs text-muted-foreground shrink-0 tabular-nums"
              >
                {formatDateTime(e.at)}
              </time>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default StatusHistory;
