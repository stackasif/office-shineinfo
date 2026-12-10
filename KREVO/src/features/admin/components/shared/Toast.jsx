
"use client";

import { useEffect } from "react";
import { CheckCircle, Info, X } from "lucide-react";

export default function Toast({
  message,
  type = "success",
  onClose,
}) {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const isSuccess = type === "success";
  const isError = type === "error";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed right-5 top-5 z-[100] flex w-[calc(100%-40px)] max-w-sm items-center gap-3 rounded-xl border p-4 shadow-lg ${
  isError
    ? "border-[#D9B8B2] bg-[#F5E8E5]"
    : "border-[#D4D0C3] bg-[#F1EFE6]"
}`}>
      <div
  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
    isSuccess
      ? "bg-[#DCE6D8]"
      : isError
      ? "bg-[#EADBD7]"
      : "bg-[#E3E0D5]"
  }`}
>
  {isSuccess ? (
    <CheckCircle size={18} className="text-[#45613F]" />
  ) : isError ? (
    <X size={18} className="text-[#A45E50]" />
  ) : (
    <Info size={18} className="text-[#777368]" />
  )}
</div>

      <p
  className={`flex-1 text-sm font-medium ${
    isError ? "text-[#8B4940]" : "text-[#22201E]"
  }`}
>
  {message}
</p>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="text-[#777368] transition hover:text-[#22201E]"
      >
        <X size={17} />
      </button>
    </div>
  );
}
