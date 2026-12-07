"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type FeedbackType = "success" | "error" | "warning" | "info";

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
  message: string;
  type?: FeedbackType;
  title?: string;
}

const config: Record<
  FeedbackType,
  {
    title: string;
    icon: typeof CheckCircle2;
    bar: string;
    iconBg: string;
    iconColor: string;
    halo: string;
    button: string;
  }
> = {
  success: {
    title: "Success",
    icon: CheckCircle2,
    bar: "from-emerald-400 to-green-500",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    halo: "ring-emerald-100/80",
    button: "bg-emerald-600 hover:bg-emerald-700 focus-visible:ring-emerald-500",
  },
  error: {
    title: "Something went wrong",
    icon: XCircle,
    bar: "from-rose-400 to-red-500",
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
    halo: "ring-red-100/80",
    button: "bg-red-600 hover:bg-red-700 focus-visible:ring-red-500",
  },
  warning: {
    title: "Please note",
    icon: AlertTriangle,
    bar: "from-amber-300 to-orange-400",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    halo: "ring-amber-100/80",
    button: "bg-amber-500 hover:bg-amber-600 focus-visible:ring-amber-400",
  },
  info: {
    title: "Update",
    icon: Info,
    bar: "from-sky-400 to-blue-500",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    halo: "ring-blue-100/80",
    button: "bg-blue-600 hover:bg-blue-700 focus-visible:ring-blue-500",
  },
};

export function FeedbackModal({ open, onClose, message, type = "info", title }: FeedbackModalProps) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  // Keep the last content so the exit animation still shows the message after the parent clears it.
  const last = useRef({ message, type, title });
  if (open) last.current = { message, type, title };

  useEffect(() => {
    if (open) {
      setMounted(true);
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    setVisible(false);
    const timer = setTimeout(() => setMounted(false), 220);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const content = last.current;
  const c = config[content.type];
  const Icon = c.icon;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-modal-title"
      aria-describedby="feedback-modal-message"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 bg-slate-950/45 backdrop-blur-[3px] transition-opacity duration-200",
          visible ? "opacity-100" : "opacity-0"
        )}
      />

      <div
        className={cn(
          "relative w-full max-w-[420px] overflow-hidden rounded-3xl bg-white shadow-[0_30px_90px_-20px_rgba(15,23,42,0.45)]",
          "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
          visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-95 opacity-0"
        )}
      >
        <div className={cn("absolute inset-x-0 top-0 h-1.5 overflow-hidden bg-gradient-to-r", c.bar)}>
          <div className="feedback-sheen h-full w-1/3 bg-white/50 blur-[2px]" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center px-7 pb-8 pt-10 text-center sm:px-9">
          <div
            className={cn(
              "flex h-16 w-16 items-center justify-center rounded-full ring-8",
              c.iconBg,
              c.halo,
              visible ? "feedback-icon-pop" : "opacity-0"
            )}
          >
            <Icon className={cn("h-8 w-8", c.iconColor)} strokeWidth={2.25} />
          </div>

          <h2
            id="feedback-modal-title"
            className={cn(
              "mt-5 text-xl font-semibold tracking-tight text-gray-900 transition-all duration-300 delay-100",
              visible ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
            )}
          >
            {content.title || c.title}
          </h2>

          <p
            id="feedback-modal-message"
            className={cn(
              "mt-2.5 max-w-[320px] whitespace-pre-line text-sm leading-6 text-gray-600 transition-all duration-300 delay-150",
              visible ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
            )}
          >
            {content.message}
          </p>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            className={cn(
              "mt-7 w-full rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 delay-200",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.985]",
              visible ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0",
              c.button
            )}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
