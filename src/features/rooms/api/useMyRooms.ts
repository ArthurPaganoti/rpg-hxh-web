import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';
import type { RoomResponseDTO } from '../../../shared/api/types';

export function useMyRooms() {
  return useQuery({
    queryKey: ['rooms'],
    queryFn: async () => {
      const { body } = await apiFetch<RoomResponseDTO[]>('/rooms');
      return body.content ?? [];
    },
  });
}