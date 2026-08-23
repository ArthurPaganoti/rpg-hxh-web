import { Link } from 'react-router-dom';
import type { RoomResponseDTO } from '../../../shared/api/types';
import { useRoomCover } from '../api/useRoomCover';

interface RoomCardProps {
  room: RoomResponseDTO;
}

export function RoomCard({ room }: RoomCardProps) {
  const createdAt = new Date(room.createdAt).toLocaleDateString('pt-BR');
  const { data: coverUrl } = useRoomCover(room.id, room.hasCover);

  return (
    <Link
      to={`/rooms/${room.id}`}
      className="block overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-nen-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-nen-500"
    >
      <article>
        {room.hasCover && (
          <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
            {coverUrl && (
              <img src={coverUrl} alt="" className="h-full w-full object-cover" />
            )}
          </div>
        )}

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-semibold">{room.name}</h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400">
              {room.currentPlayers}/{room.maxPlayers}
            </span>
          </div>

          {room.description && (
            <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
              {room.description}
            </p>
          )}

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Mestre: {room.masterName}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
            Criada em {createdAt}
          </p>
        </div>
      </article>
    </Link>
  );
}
