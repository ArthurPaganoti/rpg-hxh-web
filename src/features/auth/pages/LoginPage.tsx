 import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { LoginForm } from '../components/LoginForm';

export function LoginPage() {
  const location = useLocation();
  const justRegistered = Boolean(
    (location.state as { registered?: boolean } | null)?.registered,
  );
  const [recoveryNotice, setRecoveryNotice] = useState(false);

  return (
    <AuthLayout
      title={
        <>
          RPG <span className="text-nen-500 dark:text-nen-400">HxH</span>
        </>
      }
      subtitle="Entre com sua conta para acessar suas salas"
    >
      {justRegistered && (
        <p className="mb-5 rounded-md border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-400">
          Conta criada com sucesso. Faça login para continuar.
        </p>
      )}

      <LoginForm />

      <div className="mt-6 flex flex-col gap-1.5 text-sm text-slate-500 dark:text-slate-400">
        <p>
          Não tem conta?{' '}
          <Link
            to="/register"
            className="font-medium text-nen-600 hover:underline dark:text-nen-400"
          >
            Criar conta
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setRecoveryNotice(true)}
          className="w-fit text-left font-medium text-nen-600 hover:underline dark:text-nen-400"
        >
          Esqueci minha senha
        </button>
        {recoveryNotice && (
          <p className="text-slate-500 dark:text-slate-500">
            A recuperação de senha ainda está em desenvolvimento. Entre em
            contato com o administrador para redefinir seu acesso.
          </p>
        )}
      </div>
    </AuthLayout>
  );
}