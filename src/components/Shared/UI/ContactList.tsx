import type { ContactRow } from "@/constants/contact";
import { cn } from "@/lib/utils";

import ContactNotice from "./ContactNotice";

type ContactListProps = {
  rows: ContactRow[];
  // "rows": divided table-style list with a label column (policy pages).
  // "cards": individual bordered cards with an icon chip (About / FAQ).
  variant?: "rows" | "cards";
  className?: string;
  // Hide the "website enquiries only" notice shown above the list.
  hideNotice?: boolean;
};

const linkClass =
  "rounded-sm underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

const isExternal = (href: string) => href.startsWith("http");
const externalProps = (href: string) =>
  isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

const ValueText = ({ value, note }: { value: string; note?: string }) => (
  <>
    {value}
    {note ? (
      <span className="font-normal text-muted-foreground"> ({note})</span>
    ) : null}
  </>
);

const ContactList = ({
  rows,
  variant = "rows",
  className,
  hideNotice = false,
}: ContactListProps) => (
  <div className={className}>
    {hideNotice ? null : <ContactNotice className="mb-3" />}
    <ContactRows rows={rows} variant={variant} />
  </div>
);

const ContactRows = ({
  rows,
  variant,
}: Required<Pick<ContactListProps, "rows" | "variant">>) => {
  if (variant === "cards") {
    return (
      <ul className="space-y-3">
        {rows.map(({ icon: Icon, label, value, note, href }) => {
          const body = (
            <>
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {label}
                </span>
                <span className="block truncate text-sm font-medium text-foreground">
                  <ValueText value={value} note={note} />
                </span>
              </span>
            </>
          );

          return (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  {...externalProps(href)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border border-border bg-background p-3 transition-colors hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  )}
                >
                  {body}
                </a>
              ) : (
                <div className="flex items-center gap-3 rounded-lg border border-border bg-background p-3">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      {rows.map(({ icon: Icon, label, value, note, href }) => (
        <li
          key={label}
          className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:gap-4"
        >
          <div className="flex items-center gap-2.5 sm:w-56 sm:shrink-0">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Icon className="size-4" />
            </span>
            <span className="text-sm font-semibold text-foreground">{label}</span>
          </div>
          {href ? (
            <a
              href={href}
              {...externalProps(href)}
              className={cn(linkClass, "text-sm font-medium text-primary")}
            >
              <ValueText value={value} note={note} />
            </a>
          ) : (
            <span className="text-sm leading-relaxed text-muted-foreground">
              <ValueText value={value} note={note} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};

export default ContactList;