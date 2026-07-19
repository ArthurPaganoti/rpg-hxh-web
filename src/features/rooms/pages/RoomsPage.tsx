import { ThemeToggle } from '../../../shared/components/ThemeToggle';

export function RoomsPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-2 px-6">
      <div className="absolute right-6 top-6">
        <ThemeToggle />
      </div>
      <h1 className="text-2xl font-semibold">Suas salas</h1>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        A listagem de salas está em desenvolvimento.
      </p>
    </main>
  );
}