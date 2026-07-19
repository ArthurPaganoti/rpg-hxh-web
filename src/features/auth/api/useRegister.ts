import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../../../shared/api/client';
import type { RegisterDTO } from '../../../shared/api/types';

async function register(dto: RegisterDTO): Promise<void> {
  await apiFetch<null>('/register', {
    method: 'POST',
    body: JSON.stringify(dto),
  });
}

export function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: register,
    onSuccess: () => {
      navigate('/login', { state: { registered: true } });
    },
  });
}