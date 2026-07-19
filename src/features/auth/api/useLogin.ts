import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../../../shared/api/client';
import { setToken } from '../../../shared/lib/auth';
import type { LoginDTO } from '../../../shared/api/types';

async function login(dto: LoginDTO): Promise<string> {
  const { headers } = await apiFetch<null>('/login', {
    method: 'POST',
    body: JSON.stringify(dto),
  });

  const authorization = headers.get('Authorization');
  if (!authorization) {
    throw new Error('Token nao retornado pelo servidor');
  }

  return authorization.replace(/^Bearer\s+/i, '');
}

export function useLogin() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: login,
    onSuccess: (token) => {
      setToken(token);
      navigate('/rooms');
    },
  });
}
