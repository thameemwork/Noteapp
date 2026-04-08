import { useEffect, type ReactNode } from "react";
import { CheckIcon, ErrorIcon, InfoIcon, CloseIcon } from "./Icons";

export interface ToastData {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

interface ToastProps {
  toasts: ToastData[];
  onRemove: (id: number) => void;
}

const icons: Record<ToastData["type"], ReactNode> = {
  success: <CheckIcon size={18} />,
  error: <ErrorIcon size={18} />,
  info: <InfoIcon size={18} />,
};

const colors: Record<ToastData["type"], string> = {
  success: "bg-emerald-500",
  error: "bg-red-500",
  info: "bg-[#ff6b21]",
};

export default function Toast({ toasts, onRemove }: ToastProps) {
  return (
    <div className="fixed top-4 right-4 z-100 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onRemove }: { toast: ToastData; onRemove: (id: number) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(toast.id), 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <div
      className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-white text-sm font-medium ${colors[toast.type]} animate-slide-in min-w-62.5 max-w-90`}
    >
      <span className="leading-none shrink-0">{icons[toast.type]}</span>
      <span className="flex-1">{toast.message}</span>
      <button
        onClick={() => onRemove(toast.id)}
        className="opacity-70 hover:opacity-100 transition-opacity cursor-pointer leading-none ml-1 text-sm"
      >
        <CloseIcon size={12} />
      </button>
    </div>
  );
}
