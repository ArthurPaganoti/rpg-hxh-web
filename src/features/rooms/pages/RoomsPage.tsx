import { ThemeToggle } from '../../../shared/components/ThemeToggle';

export function RoomsPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6">
      <div className="absolute right-6 top-6">
        <ThemeToggle />
      </div>
      <h1 className="text-3xl font-bold">
        Salas <span className="nen-text">em breve</span>
      </h1>
      <p className="text-slate-600 dark:text-slate-400">
        Login realizado com sucesso — a listagem de salas chega na próxima missão. 🎯
      </p>
    </main>
  );
}