import { useState } from 'react';
import type { RoomMemberResponseDTO } from '../../../shared/api/types';

type PendingAction = 'remove' | 'ban';

interface MembersListProps {
  members: RoomMemberResponseDTO[];
  canManage?: boolean;
  onRemove?: (userId: number) => void;
  onBan?: (userId: number) => void;
  pendingId?: number | null;
}

export function MembersList({
  members,
  canManage = false,
  onRemove,
  onBan,
  pendingId,
}: MembersListProps) {
  const [confirming, setConfirming] = useState<{ id: number; action: PendingAction } | null>(null);

  return (
    <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
      {members.map((member) => (
        <li key={member.id} className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-nen-600 text-sm font-medium text-white">
              {member.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <p className="text-sm font-medium">{member.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Entrou em {new Date(member.joinedAt).toLocaleDateString('pt-BR')}
              </p>
            </div>
          </div>

          {member.isMaster ? (
            <span className="rounded-full bg-spark-400/20 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-spark-400">
              Mestre
            </span>
          ) : (
            canManage &&
            (confirming?.id === member.id ? (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-600 dark:text-slate-400">
                  {confirming.action === 'ban' ? 'Banir?' : 'Remover?'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (confirming.action === 'ban') onBan?.(member.id);
                    else onRemove?.(member.id);
                    setConfirming(null);
                  }}
                  disabled={pendingId === member.id}
                  className="font-medium text-red-600 hover:underline disabled:opacity-60 dark:text-red-400"
                >
                  Sim
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming(null)}
                  className="text-slate-500 hover:underline dark:text-slate-400"
                >
                  Não
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-sm">
                <button
                  type="button"
                  onClick={() => setConfirming({ id: member.id, action: 'remove' })}
                  className="font-medium text-slate-600 hover:underline dark:text-slate-300"
                >
                  Remover
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming({ id: member.id, action: 'ban' })}
                  className="font-medium text-red-600 hover:underline dark:text-red-400"
                >
                  Banir
                </button>
              </div>
            ))
          )}
        </li>
      ))}
    </ul>
  );
}