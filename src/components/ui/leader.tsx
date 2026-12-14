/** Dotted hairline leader that fills the space between a label and its meta. */
export function Leader({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-px min-w-6 flex-1 bg-[radial-gradient(circle,rgb(154_159_178/0.5)_0.6px,transparent_0.8px)] bg-[length:6px_1px] bg-repeat-x ${className}`}
    />
  );
}
