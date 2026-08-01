import { Link } from 'react-router-dom';
import type { RoomResponseDTO } from '../../../shared/api/types';

interface RoomCardProps {
  room: RoomResponseDTO;
}

export function RoomCard({ room }: RoomCardProps) {
  const createdAt = new Date(room.createdAt).toLocaleDateString('pt-BR');

  return (
    <Link
      to={`/rooms/${room.id}`}
      className="block rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-nen-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-nen-500"
    >
      <article>
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-semibold">{room.name}</h2>
          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400">
            {room.currentPlayers}/{room.maxPlayers}
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Mestre: {room.masterName}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
          Criada em {createdAt}
        </p>
      </article>
    </Link>
  );
}
