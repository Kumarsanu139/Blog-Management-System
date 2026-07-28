import React, { useEffect } from "react";
import Button from "./Button.jsx";

export default function Modal({
  isOpen,
  onClose,
  title,
  confirmText = "Confirm",
  confirmVariant = "danger",
  onConfirm,
  loading = false,
  children,
}) {
  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm animate-fadeIn"
        onClick={loading ? undefined : onClose}
      />

      {/* Modal card content */}
      <div
        className="relative w-full max-w-md bg-bg-surface border border-border-base rounded-2xl p-6 shadow-xl z-10 animate-scaleUp text-left"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {title && (
          <h3
            id="modal-title"
            className="text-lg font-bold text-text-base mb-2"
          >
            {title}
          </h3>
        )}

        <div className="text-sm text-text-secondary mb-6 leading-relaxed">
          {children}
        </div>

        <div className="flex justify-end gap-3">
          <Button
            variant="ghost"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            variant={confirmVariant}
            onClick={onConfirm}
            loading={loading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}
