const cx = (...c) => c.filter(Boolean).join(" ");

const buttonSizes = {
  sm: "min-h-9 px-4 text-small",
  md: "min-h-11 px-6 text-body",
  lg: "min-h-[52px] px-8 text-body-lg",
  new: "min-h-[52px] px-6 text-body",
};

const buttonVariants = {
  primary: "bg-brand text-on-brand border-transparent enabled:hover:bg-brand-strong",
  secondary: "bg-transparent text-ink border-line enabled:hover:bg-surface-raised",
  ghost: "bg-transparent text-brand-strong border-transparent enabled:hover:bg-brand-tint",
};

export function Button({ variant = "primary", size = "md", iconLeft, iconRight, children, className, ...rest }) {
  return (
    <button
      className={cx(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border font-semibold outline-none",
        "transition-[background-color,transform] duration-150 enabled:active:scale-[0.98]",
        "focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ground",
        "disabled:cursor-not-allowed disabled:opacity-45",
        buttonSizes[size], buttonVariants[variant], className
      )}
      {...rest}
    >
      {iconLeft}{children}{iconRight}
    </button>
  );
}

export function Card({ featured = false, interactive = false, padding = "p-6", children, className, ...rest }) {
  return (
    <div
      className={cx(
        "rounded-lg border bg-surface text-ink transition-colors duration-150",
        featured ? "border-brand shadow-glow" : "border-line",
        interactive && "cursor-pointer hover:bg-surface-raised",
        padding, className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Input({ label, hint, error, className, id, ...rest }) {
  const uid = id || (label ? "in-" + label.replace(/\W+/g, "-").toLowerCase() : undefined);
  return (
    <div className={cx("flex flex-col gap-2", className)}>
      {label && <label htmlFor={uid} className="text-label font-semibold text-ink">{label}</label>}
      <input
        id={uid}
        aria-invalid={!!error}
        aria-describedby={error || hint ? `${uid}-msg` : undefined}
        className={cx(
          "min-h-11 rounded-md border bg-surface px-4 text-body text-ink outline-none transition-colors duration-150",
          error
            ? "border-signal-error ring-1 ring-signal-error"
            : "border-line focus:border-brand focus:ring-1 focus:ring-brand"
        )}
        {...rest}
      />
      {(error || hint) && (
        <span id={`${uid}-msg`} className={cx("text-small", error ? "text-signal-error" : "text-ink-muted")}>
          {error || hint}
        </span>
      )}
    </div>
  );
}

const tones = {
  brand: "border-transparent bg-brand-tint text-brand-strong",
  ok: "border-signal-ok bg-transparent text-signal-ok",
  warn: "border-signal-warn bg-transparent text-signal-warn",
  error: "border-signal-error bg-transparent text-signal-error",
};

export function Tag({ tone = "brand", children, className }) {
  return (
    <span className={cx("inline-flex items-center whitespace-nowrap rounded-pill border px-3 py-1 text-label font-semibold", tones[tone], className)}>
      {children}
    </span>
  );
}
