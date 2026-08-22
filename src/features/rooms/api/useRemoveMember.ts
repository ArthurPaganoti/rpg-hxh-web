import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';

export function useRemoveMember(roomId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: number) => {
      await apiFetch<null>(`/rooms/${roomId}/members/${userId}`, { method: 'DELETE' });
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['rooms', roomId, 'members'] });
      void queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
  });
}
