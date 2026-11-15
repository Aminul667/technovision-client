import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type InlineLink = { token: string; href: string; internal?: boolean };
export type LeadItem = { lead: string; text: string };

const linkClass =
  "rounded-sm font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

// Splits `text` on each known token and wraps matches in the appropriate link.
// Internal tokens use next/link; external http(s) tokens open in a new tab;
// anything else (e.g. mailto:) renders a plain anchor.
export function linkify(text: string, links: InlineLink[] = []): ReactNode[] {
  if (links.length === 0) return [text];
  let nodes: ReactNode[] = [text];
  links.forEach(({ token, href, internal }) => {
    const out: ReactNode[] = [];
    nodes.forEach((node) => {
      if (typeof node !== "string") {
        out.push(node);
        return;
      }
      node.split(token).forEach((part, i) => {
        if (i > 0) {
          const key = `${token}-${out.length}`;
          if (internal) {
            out.push(
              <Link key={key} href={href} className={linkClass}>
                {token}
              </Link>
            );
          } else if (href.startsWith("http")) {
            out.push(
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {token}
              </a>
            );
          } else {
            out.push(
              <a key={key} href={href} className={linkClass}>
                {token}
              </a>
            );
          }
        }
        if (part !== "") out.push(part);
      });
    });
    nodes = out;
  });
  return nodes;
}

export const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="text-xl font-bold text-foreground sm:text-2xl">{children}</h2>
);

export const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="text-base font-semibold text-foreground">{children}</h3>
);

// Builds the prose helpers bound to a page's inline-link map, so pages can use
// <Para>/<Prose>/<Bullets>/<LeadList> without threading `links` through each call.
// Pass no argument (or []) for a page with no inline links.
export function createPolicyProse(links: InlineLink[] = []) {
  const Para = ({
    children,
    className,
  }: {
    children: string;
    className?: string;
  }) => (
    <p className={cn("text-sm leading-relaxed text-muted-foreground", className)}>
      {linkify(children, links)}
    </p>
  );

  const Prose = ({
    paragraphs,
    className,
  }: {
    paragraphs: string[];
    className?: string;
  }) => (
    <div className={cn("space-y-4", className)}>
      {paragraphs.map((p) => (
        <Para key={p}>{p}</Para>
      ))}
    </div>
  );

  const Bullets = ({
    items,
    className,
  }: {
    items: string[];
    className?: string;
  }) => (
    <ul className={cn("space-y-2.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
        >
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
          <span>{linkify(item, links)}</span>
        </li>
      ))}
    </ul>
  );

  const LeadList = ({
    items,
    className,
  }: {
    items: LeadItem[];
    className?: string;
  }) => (
    <ul className={cn("space-y-2.5", className)}>
      {items.map(({ lead, text }) => (
        <li
          key={lead}
          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
        >
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
          <span>
            <span className="font-medium text-foreground">{lead}</span>{" "}
            {linkify(text, links)}
          </span>
        </li>
      ))}
    </ul>
  );

  return { Para, Prose, Bullets, LeadList };
}