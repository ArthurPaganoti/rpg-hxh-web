import { Link } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { RegisterForm } from '../components/RegisterForm';

export function RegisterPage() {
  return (
    <AuthLayout
      title={
        <>
          Criar conta no RPG{' '}
          <span className="text-nen-500 dark:text-nen-400">HxH</span>
        </>
      }
      subtitle="Preencha seus dados para começar a jogar"
    >
      <RegisterForm />

      <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
        Já tem conta?{' '}
        <Link
          to="/login"
          className="font-medium text-nen-600 hover:underline dark:text-nen-400"
        >
          Entrar
        </Link>
      </p>
    </AuthLayout>
  );
}