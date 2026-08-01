import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';
import type { RoomMemberResponseDTO } from '../../../shared/api/types';

export function useRoomMembers(roomId: string) {
  return useQuery({
    queryKey: ['rooms', roomId, 'members'],
    queryFn: async () => {
      const { body } = await apiFetch<RoomMemberResponseDTO[]>(`/rooms/${roomId}/members`);
      return body.content ?? [];
    },
  });
}
