import type { RoomBanResponseDTO } from '../../../shared/api/types';

interface BannedListProps {
  bans: RoomBanResponseDTO[];
  onUnban: (userId: number) => void;
  unbanningId?: number | null;
}

export function BannedList({ bans, onUnban, unbanningId }: BannedListProps) {
  return (
    <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
      {bans.map((ban) => (
        <li key={ban.id} className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-sm font-medium">{ban.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Banido em {new Date(ban.bannedAt).toLocaleDateString('pt-BR')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onUnban(ban.id)}
            disabled={unbanningId === ban.id}
            className="text-sm font-medium text-nen-600 hover:underline disabled:opacity-60 dark:text-nen-400"
          >
            Desbanir
          </button>
        </li>
      ))}
    </ul>
  );
}