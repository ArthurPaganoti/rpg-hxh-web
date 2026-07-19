import type { RoomResponseDTO } from '../../../shared/api/types';

interface RoomCardProps {
  room: RoomResponseDTO;
  onEdit: (room: RoomResponseDTO) => void;
}

function PencilIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
    </svg>
  );
}

export function RoomCard({ room, onEdit }: RoomCardProps) {
  const createdAt = new Date(room.createdAt).toLocaleDateString('pt-BR');

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-nen-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-nen-500">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-semibold">{room.name}</h2>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400">
            {room.currentPlayers}/{room.maxPlayers}
          </span>
          {room.isMaster && (
            <button
              type="button"
              onClick={() => onEdit(room)}
              aria-label={`Editar sala ${room.name}`}
              title="Editar sala"
              className="flex h-6 w-6 items-center justify-center rounded text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
            >
              <PencilIcon />
            </button>
          )}
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Mestre: {room.masterName}
      </p>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
        Criada em {createdAt}
      </p>
    </article>
  );
}