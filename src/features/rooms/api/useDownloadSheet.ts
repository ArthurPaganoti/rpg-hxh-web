import { useMutation } from '@tanstack/react-query';
import { apiDownload } from '../../../shared/api/client';

export function useDownloadSheet(roomId: string) {
  return useMutation({
    mutationFn: async (userId: number) => {
      const { blob, fileName } = await apiDownload(`/rooms/${roomId}/sheets/${userId}/download`);

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = fileName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    },
  });
}