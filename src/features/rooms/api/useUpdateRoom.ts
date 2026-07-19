import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';
import type { RoomResponseDTO, UpdateRoomDTO } from '../../../shared/api/types';

export function useUpdateRoom(roomId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dto: UpdateRoomDTO) => {
      const { body } = await apiFetch<RoomResponseDTO>(`/rooms/${roomId}`, {
        method: 'PATCH',
        body: JSON.stringify(dto),
      });
      return body.content;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
  });
}
