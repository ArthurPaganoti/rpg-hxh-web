import killuaGodspeed from '../../../assets/killua-godspeed.png';
import { ThemeToggle } from '../../../shared/components/ThemeToggle';
import { LoginForm } from '../components/LoginForm';

export function LoginPage() {
  return (
    <main className="relative flex min-h-screen">
      <section
        aria-hidden
        className="relative hidden flex-1 overflow-hidden lg:block"
      >
        <img
          src={killuaGodspeed}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-slate-100 dark:to-slate-950" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-10">
          <blockquote className="max-w-md">
            <p className="text-lg font-medium italic text-slate-100">
              “Assassinar é o trabalho da minha família… mas eu escolhi ser um
              Hunter.”
            </p>
            <footer className="mt-2 text-sm text-nen-300">
              — Killua Zoldyck
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="absolute right-6 top-6">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-nen-600 dark:text-nen-400">
              Associação Hunter
            </p>
            <h1 className="mt-2 text-4xl font-bold">
              RPG <span className="nen-text">HxH</span>
            </h1>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Apresente sua Licença Hunter para entrar
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/90 p-8 backdrop-blur nen-glow dark:border-slate-800 dark:bg-slate-900/80">
            <LoginForm />
          </div>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Ainda não é um Hunter?{' '}
            <span className="cursor-not-allowed font-medium text-nen-600 opacity-70 dark:text-nen-400">
              Registro em breve
            </span>
          </p>
        </div>
      </section>
    </main>
  );
}