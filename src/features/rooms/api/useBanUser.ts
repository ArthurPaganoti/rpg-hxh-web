import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';

export function useBanUser(roomId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: number) => {
      await apiFetch<null>(`/rooms/${roomId}/bans/${userId}`, { method: 'POST' });
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['rooms', roomId, 'members'] });
      void queryClient.invalidateQueries({ queryKey: ['rooms', roomId, 'bans'] });
      void queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
  });
}