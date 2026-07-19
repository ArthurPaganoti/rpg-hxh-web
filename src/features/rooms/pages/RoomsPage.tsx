import { useState } from 'react';
import { ThemeToggle } from '../../../shared/components/ThemeToggle';
import { UserMenu } from '../../../shared/components/UserMenu';
import { Button } from '../../../shared/components/Button';
import type { RoomResponseDTO } from '../../../shared/api/types';
import { useMyRooms } from '../api/useMyRooms';
import { CreateRoomDialog } from '../components/CreateRoomDialog';
import { EditRoomDialog } from '../components/EditRoomDialog';
import { RoomCard } from '../components/RoomCard';

export function RoomsPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<RoomResponseDTO | null>(null);
  const { data: rooms, isLoading, isError } = useMyRooms();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-8">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          RPG <span className="text-nen-500 dark:text-nen-400">HxH</span>
        </h1>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <UserMenu />
        </div>
      </header>

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-medium">Suas salas</h2>
        <Button type="button" onClick={() => setCreateOpen(true)}>
          Criar sala
        </Button>
      </div>

      {isLoading && (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Carregando salas…
        </p>
      )}

      {isError && (
        <p className="rounded-md border border-red-300 bg-red-50 px-4 py-2.5 text-sm text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-400">
          Não foi possível carregar suas salas. Verifique a conexão e tente novamente.
        </p>
      )}

      {rooms && rooms.length === 0 && (
        <div className="rounded-lg border border-dashed border-slate-300 px-6 py-12 text-center dark:border-slate-700">
          <p className="font-medium">Você ainda não participa de nenhuma sala</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Crie a primeira e convide seus jogadores.
          </p>
        </div>
      )}

      {rooms && rooms.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} onEdit={setEditingRoom} />
          ))}
        </div>
      )}

      <CreateRoomDialog open={createOpen} onClose={() => setCreateOpen(false)} />

      {editingRoom && (
        <EditRoomDialog room={editingRoom} onClose={() => setEditingRoom(null)} />
      )}
    </main>
  );
}