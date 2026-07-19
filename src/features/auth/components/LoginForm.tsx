import { useState, type FormEvent } from 'react';
import { ApiError } from '../../../shared/api/client';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { useLogin } from '../api/useLogin';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { mutate, isPending, error } = useLogin();

  const apiError = error instanceof ApiError ? error : null;
  const fieldErrors = apiError?.validationErrors ?? {};
  const generalError =
    error && !apiError?.validationErrors ? (error.message || 'Erro ao entrar') : null;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    mutate({ email, senha });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <Input
        label="Email"
        type="email"
        placeholder="gon@hunterxhunter.com"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={fieldErrors['email']}
      />

      <Input
        label="Senha"
        type="password"
        placeholder="••••••••"
        autoComplete="current-password"
        required
        value={senha}
        onChange={(event) => setSenha(event.target.value)}
        error={fieldErrors['senha']}
      />

      {generalError && (
        <p
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-sm text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-400"
        >
          {generalError}
        </p>
      )}

      <Button type="submit" loading={isPending}>
        ⚡ Entrar no Portal
      </Button>
    </form>
  );
}