import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export function Button({ loading = false, children, disabled, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className="rounded-md bg-nen-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-nen-500 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="inline-flex items-center justify-center gap-2">
        {loading && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        )}
        {children}
      </span>
    </button>
  );
}