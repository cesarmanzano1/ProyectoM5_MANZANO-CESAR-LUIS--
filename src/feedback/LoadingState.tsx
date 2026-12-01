//src/feedback/LoadingState.tsx

import { Spinner } from "../ui/Spinner";

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({
  message = "Cargando...",
}: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <Spinner />
      <p className="mt-3 text-sm font-medium text-[var(--text-muted)]">
        {message}
      </p>
    </div>
  );
}