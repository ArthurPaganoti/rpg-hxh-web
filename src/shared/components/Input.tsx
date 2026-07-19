import { useId, type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({ label, error, ...props }: InputProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-slate-700 dark:text-slate-300"
      >
        {label}
      </label>
      <input
        id={id}
        {...props}
        aria-invalid={Boolean(error)}
        className={`rounded-md border bg-white px-3 py-2.5 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-nen-500 focus:ring-2 focus:ring-nen-500/25 dark:bg-slate-900 dark:text-slate-100 ${
          error
            ? 'border-red-400 dark:border-red-500'
            : 'border-slate-300 dark:border-slate-700'
        }`}
      />
      {error && <span className="text-sm text-red-500">{error}</span>}
    </div>
  );
}