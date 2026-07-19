import { useState, type FormEvent } from 'react';
import { ApiError } from '../../../shared/api/client';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { useRegister } from '../api/useRegister';

export function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmacaoSenha, setConfirmacaoSenha] = useState('');
  const { mutate, isPending, error } = useRegister();

  const apiError = error instanceof ApiError ? error : null;
  const fieldErrors = apiError?.validationErrors ?? {};
  const generalError =
    error && !apiError?.validationErrors ? (error.message || 'Erro ao criar conta') : null;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    mutate({ name, email, senha, confirmacaoSenha });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <Input
        label="Nome"
        type="text"
        placeholder="Gon Freecss"
        autoComplete="name"
        required
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={fieldErrors['name']}
      />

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
        autoComplete="new-password"
        required
        value={senha}
        onChange={(event) => setSenha(event.target.value)}
        error={fieldErrors['senha']}
      />

      <Input
        label="Confirmação de senha"
        type="password"
        placeholder="Repita a senha"
        autoComplete="new-password"
        required
        value={confirmacaoSenha}
        onChange={(event) => setConfirmacaoSenha(event.target.value)}
        error={fieldErrors['confirmacaoSenha']}
      />

      {generalError && (
        <p
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 px-4 py-2.5 text-sm text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-400"
        >
          {generalError}
        </p>
      )}

      <Button type="submit" loading={isPending}>
        Criar conta
      </Button>
    </form>
  );
}