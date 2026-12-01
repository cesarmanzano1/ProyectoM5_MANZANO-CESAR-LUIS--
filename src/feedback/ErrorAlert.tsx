// src/feedback/ErrorAlert.tsx
import { Button } from "../ui/Button";

interface ErrorAlertProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorAlert({ message, onRetry }: ErrorAlertProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-500/40 bg-red-500/10 p-6 text-center"
    >
      <p className="text-sm font-bold text-red-500">Ocurrió un problema</p>
      <p className="mt-1 text-sm text-[var(--text)]">{message}</p>
      {onRetry && (
        <div className="mt-4">
          <Button variant="outline" onClick={onRetry}>
            Reintentar
          </Button>
        </div>
      )}
    </div>
  );
}