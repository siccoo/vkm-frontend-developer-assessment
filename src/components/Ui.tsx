import {
  LoaderCircle,
  AlertCircle,
  RefreshCw,
  Search,
  UserPlus,
  Trash2,
  X,
} from "lucide-react";

export function PageTitle({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {title}
        </h1>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function Spinner({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex min-h-48 items-center justify-center gap-2 text-sm text-slate-500">
      <LoaderCircle className="animate-spin" size={20} />
      {label}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center text-center p-6">
      <div className="grid h-11 w-11 place-items-center rounded-full bg-red-50 text-red-500">
        <AlertCircle />
      </div>
      <p className="mt-3 font-semibold">Unable to load data</p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{message}</p>
      <button
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50"
      >
        <RefreshCw size={15} />
        Retry
      </button>
    </div>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center text-center p-6">
      <div className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-500">
        <Search />
      </div>
      <p className="mt-3 font-semibold">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}

export function StatusBadge({ status }: { status: "active" | "inactive" }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}
    >
      {status}
    </span>
  );
}

export function Toast({
  type,
  message,
  onClose,
}: {
  type: "success" | "error";
  message: string;
  onClose: () => void;
}) {
  return (
    <div
      role="status"
      className={`fixed bottom-5 right-5 z-[70] flex max-w-sm items-start gap-3 rounded-xl border bg-white p-4 shadow-xl ${type === "success" ? "border-emerald-200" : "border-red-200"}`}
    >
      <div
        className={`mt-0.5 h-2.5 w-2.5 rounded-full ${type === "success" ? "bg-emerald-500" : "bg-red-500"}`}
      />
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button aria-label="Close notification" onClick={onClose}>
        <X size={17} />
      </button>
    </div>
  );
}

export function ConfirmDialog({
  studentName,
  loading,
  onCancel,
  onConfirm,
}: {
  studentName: string;
  loading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/45 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="grid h-11 w-11 place-items-center rounded-full bg-red-50 text-red-600">
          <Trash2 size={20} />
        </div>
        <h2 id="confirm-title" className="mt-4 text-lg font-bold">
          Remove student?
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          You are about to remove{" "}
          <strong className="text-slate-700">{studentName}</strong> from this
          class. This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            disabled={loading}
            onClick={onCancel}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            disabled={loading}
            onClick={onConfirm}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {loading && <LoaderCircle size={16} className="animate-spin" />}
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export const icons = { UserPlus, Trash2 };
