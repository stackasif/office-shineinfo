
"use client";

import { AlertTriangle, X } from "lucide-react";

export default function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        aria-describedby="confirm-modal-message"
        className="w-full max-w-md rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EADBD7]">
              <AlertTriangle size={19} className="text-[#A45E50]" />
            </div>

            <h2
              id="confirm-modal-title"
              className="text-base font-semibold text-[#22201E]"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close confirmation modal"
            className="text-[#777368] transition hover:text-[#22201E]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Message */}
        <p
          id="confirm-modal-message"
          className="mt-4 text-sm leading-6 text-[#777368]"
        >
          {message}
        </p>

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#D4D0C3] bg-[#E3E0D5] px-4 py-2.5 text-xs font-semibold text-[#22201E] transition hover:bg-[#DCD9CE]"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-[#A45E50] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#8B4940]"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
