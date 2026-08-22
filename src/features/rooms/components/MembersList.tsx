import { useState } from 'react';
import type { RoomMemberResponseDTO } from '../../../shared/api/types';

interface MembersListProps {
  members: RoomMemberResponseDTO[];
  canManage?: boolean;
  onRemove?: (userId: number) => void;
  removingId?: number | null;
}

export function MembersList({ members, canManage = false, onRemove, removingId }: MembersListProps) {
  const [confirmingId, setConfirmingId] = useState<number | null>(null);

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
            (confirmingId === member.id ? (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-600 dark:text-slate-400">Remover?</span>
                <button
                  type="button"
                  onClick={() => {
                    onRemove?.(member.id);
                    setConfirmingId(null);
                  }}
                  disabled={removingId === member.id}
                  className="font-medium text-red-600 hover:underline disabled:opacity-60 dark:text-red-400"
                >
                  Sim
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingId(null)}
                  className="text-slate-500 hover:underline dark:text-slate-400"
                >
                  Não
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingId(member.id)}
                className="text-sm font-medium text-red-600 hover:underline dark:text-red-400"
              >
                Remover
              </button>
            ))
          )}
        </li>
      ))}
    </ul>
  );
}