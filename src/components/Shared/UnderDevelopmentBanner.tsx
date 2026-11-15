import { Construction } from "lucide-react";

const UnderDevelopmentBanner = () => {
  return (
    <div
      role="status"
      className="flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 bg-warning px-4 py-2.5 text-center text-sm font-semibold text-warning-foreground sm:text-base"
    >
      <Construction className="size-4 shrink-0 sm:size-5" aria-hidden="true" />
      <p>
        This website is under development — some features may not work as
        expected.
      </p>
      <span className="rounded-full bg-warning-foreground/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide sm:text-sm">
        Product not available
      </span>
    </div>
  );
};

export default UnderDevelopmentBanner;