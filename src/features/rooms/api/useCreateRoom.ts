import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../../shared/api/client';
import type { CreateRoomDTO, RoomResponseDTO } from '../../../shared/api/types';

export function useCreateRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dto: CreateRoomDTO) => {
      const { body } = await apiFetch<RoomResponseDTO>('/rooms', {
        method: 'POST',
        body: JSON.stringify(dto),
      });
      return body.content;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
  });
}