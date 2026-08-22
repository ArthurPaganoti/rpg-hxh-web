import { useMutation } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';

export function useRevokeInvite(roomId: string) {
  return useMutation({
    mutationFn: async () => {
      await apiFetch<null>(`/rooms/${roomId}/invite`, { method: 'DELETE' });
    },
  });
}