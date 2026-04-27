import { cn } from "@/lib/cn";

export function Section({
  id,
  className,
  innerClassName,
  children,
  bleed = false,
}: {
  id?: string;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
  bleed?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative isolate w-full",
        bleed ? "py-0" : "py-24 md:py-40",
        className,
      )}
    >
      <div className={cn("relative", innerClassName)}>{children}</div>
    </section>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-2xs uppercase tracking-[0.18em] text-gold font-medium",
        className,
      )}
    >
      <span className="block h-px w-6 bg-gold/60" aria-hidden />
      {children}
    </span>
  );
}
