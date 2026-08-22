import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';
import type { SheetResponseDTO } from '../../../shared/api/types';

export function useSheets(roomId: string) {
  return useQuery({
    queryKey: ['rooms', roomId, 'sheets'],
    queryFn: async () => {
      const { body } = await apiFetch<SheetResponseDTO[]>(`/rooms/${roomId}/sheets`);
      return body.content ?? [];
    },
  });
}