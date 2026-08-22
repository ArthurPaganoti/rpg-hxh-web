import { useMutation } from '@tanstack/react-query';
import { apiDownload } from '../../../shared/api/client';

export function useViewSheet(roomId: string) {
  return useMutation({
    mutationFn: async (userId: number) => {
      const { blob } = await apiDownload(`/rooms/${roomId}/sheets/${userId}/download`);

      const url = URL.createObjectURL(blob);
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      if (!opened) {
        URL.revokeObjectURL(url);
        throw new Error('Não foi possível abrir a visualização. Verifique o bloqueador de pop-ups.');
      }
      // Revoga depois de dar tempo da aba carregar o arquivo.
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    },
  });
}