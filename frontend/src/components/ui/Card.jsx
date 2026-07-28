import React from "react";

export default function Card({
  children,
  hoverable = false,
  className = "",
  ...props
}) {
  const baseStyles = "bg-bg-surface border border-border-base rounded-2xl p-5 md:p-6 shadow-sm overflow-hidden transition-theme duration-200";
  const hoverStyles = hoverable
    ? "hover:-translate-y-1 hover:shadow-md hover:border-border-hover cursor-pointer"
    : "";

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
