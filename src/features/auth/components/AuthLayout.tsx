import type { ReactNode } from 'react';
import killuaGodspeed from '../../../assets/killua-godspeed.png';
import { ThemeToggle } from '../../../shared/components/ThemeToggle';

interface AuthLayoutProps {
  title: ReactNode;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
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
      </section>

      <section className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="absolute right-6 top-6">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">{title}</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {subtitle}
            </p>
          </div>

          {children}
        </div>
      </section>
    </main>
  );
}