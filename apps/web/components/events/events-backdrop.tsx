import { TechnicalBackground } from "@/components/shared/technical-background";

type EventsBackdropProps = { className?: string };

/**
 * Ambient header shapes shared by the events pages that slide in on scroll.
 * Place inside a positioned container.
 */
export function EventsBackdrop({ className }: EventsBackdropProps) {
  return (
    <div
      aria-hidden="true"
      data-events-backdrop
      className={[
        "pointer-events-none absolute inset-x-0 top-0 z-0 [mask-image:linear-gradient(#000_65%,transparent)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <TechnicalBackground variant="events" />
    </div>
  );
}
