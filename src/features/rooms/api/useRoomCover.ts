import { useQuery } from '@tanstack/react-query';
import { apiDownload } from '../../../shared/api/client';

export function useRoomCover(roomId: string, hasCover: boolean) {
  return useQuery({
    queryKey: ['rooms', roomId, 'cover'],
    enabled: hasCover,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const { blob } = await apiDownload(`/rooms/${roomId}/cover`);
      return URL.createObjectURL(blob);
    },
  });
}
