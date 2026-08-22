import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';
import type { RoomBanResponseDTO } from '../../../shared/api/types';

export function useRoomBans(roomId: string, enabled: boolean) {
  return useQuery({
    queryKey: ['rooms', roomId, 'bans'],
    enabled,
    queryFn: async () => {
      const { body } = await apiFetch<RoomBanResponseDTO[]>(`/rooms/${roomId}/bans`);
      return body.content ?? [];
    },
  });
}