import type { RoomMemberResponseDTO } from '../../../shared/api/types';

interface MembersListProps {
  members: RoomMemberResponseDTO[];
}

export function MembersList({ members }: MembersListProps) {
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
          {member.isMaster && (
            <span className="rounded-full bg-spark-400/20 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-spark-400">
              Mestre
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
