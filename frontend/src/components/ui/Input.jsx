import React from "react";

export default function Input({
  label,
  error,
  textarea = false,
  className = "",
  id,
  ...props
}) {
  const inputId = id || Math.random().toString(36).substring(2, 9);
  
  const baseInputStyles = "w-full rounded-xl border bg-bg-surface px-4 py-2.5 text-sm text-text-base outline-none transition-theme duration-200 placeholder:text-text-muted focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 disabled:opacity-50 disabled:bg-bg-elevated";
  
  const borderStyles = error
    ? "border-state-error focus:border-state-error focus:ring-state-error/10"
    : "border-border-base focus:border-brand-primary";

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-semibold uppercase tracking-wider text-text-secondary"
        >
          {label}
        </label>
      )}
      {textarea ? (
        <textarea
          id={inputId}
          className={`${baseInputStyles} ${borderStyles} min-h-[120px] resize-y`}
          {...props}
        />
      ) : (
        <input
          id={inputId}
          className={`${baseInputStyles} ${borderStyles}`}
          {...props}
        />
      )}
      {error && (
        <span className="text-xs font-medium text-state-error mt-0.5 animate-fadeIn">
          {error}
        </span>
      )}
    </div>
  );
}
