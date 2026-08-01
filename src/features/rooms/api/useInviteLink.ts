import { useMutation } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';
import type { InviteResponseDTO } from '../../../shared/api/types';

export function useInviteLink(roomId: string) {
  return useMutation({
    mutationFn: async () => {
      const { body } = await apiFetch<InviteResponseDTO>(`/rooms/${roomId}/invite`);
      if (!body.content) {
        throw new Error('Convite nao retornado pelo servidor');
      }
      return body.content.inviteUrl;
    },
  });
}
