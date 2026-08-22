import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';
import type { RoomResponseDTO } from '../../../shared/api/types';

export function useRoom(roomId: string) {
  return useQuery({
    queryKey: ['rooms', roomId],
    queryFn: async () => {
      const { body } = await apiFetch<RoomResponseDTO>(`/rooms/${roomId}`);
      if (!body.content) {
        throw new Error('Sala nao retornada pelo servidor');
      }
      return body.content;
    },
  });
}