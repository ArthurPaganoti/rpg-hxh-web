import { useRef, useState, type FormEvent } from 'react';
import { ApiError } from '../../../shared/api/client';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import type { RoomResponseDTO } from '../../../shared/api/types';
import { useDeleteCover } from '../api/useDeleteCover';
import { useDeleteRoom } from '../api/useDeleteRoom';
import { useUpdateRoom } from '../api/useUpdateRoom';
import { useUploadCover } from '../api/useUploadCover';

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 10;

interface EditRoomDialogProps {
  room: RoomResponseDTO;
  onClose: () => void;
}

export function EditRoomDialog({ room, onClose }: EditRoomDialogProps) {
  const [name, setName] = useState(room.name);
  const [description, setDescription] = useState(room.description ?? '');
  const [maxPlayers, setMaxPlayers] = useState(String(room.maxPlayers));
  const [maxPlayersError, setMaxPlayersError] = useState<string | undefined>();
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateRoom = useUpdateRoom(room.id);
  const deleteRoom = useDeleteRoom(room.id);
  const uploadCover = useUploadCover(room.id);
  const deleteCover = useDeleteCover(room.id);

  const error = updateRoom.error ?? deleteRoom.error;
  const apiError = error instanceof ApiError ? error : null;
  const fieldErrors = apiError?.validationErrors ?? {};
  const generalError =
    error && !apiError?.validationErrors ? (error.message || 'Erro ao salvar') : null;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const parsed = Number(maxPlayers);
    if (!Number.isInteger(parsed) || parsed < MIN_PLAYERS || parsed > MAX_PLAYERS) {
      setMaxPlayersError(`O número máximo de jogadores é ${MAX_PLAYERS}`);
      return;
    }
    setMaxPlayersError(undefined);

    updateRoom.mutate(
      { name, description: description.trim(), maxPlayers: parsed },
      { onSuccess: onClose },
    );
  }

  function handleCoverChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      uploadCover.mutate(file);
    }
    event.target.value = '';
  }

  function handleDelete() {
    deleteRoom.mutate(undefined, { onSuccess: onClose });
  }

  return (
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-slate-950/60 px-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-room-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <h2 id="edit-room-title" className="mb-5 text-lg font-semibold">
          Editar sala
        </h2>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <Input
            label="Nome da sala"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={fieldErrors['name']}
          />

          <div>
            <label
              htmlFor="edit-room-description"
              className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Descrição
            </label>
            <textarea
              id="edit-room-description"
              rows={3}
              maxLength={500}
              placeholder="Sobre o que é a campanha?"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="w-full resize-none rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-nen-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            {fieldErrors['description'] && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">{fieldErrors['description']}</p>
            )}
          </div>

          <div>
            <span className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Imagem da sala
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={handleCoverChange}
            />
            <div className="flex items-center gap-3 text-sm">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadCover.isPending}
                className="rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {uploadCover.isPending ? 'Enviando…' : room.hasCover ? 'Trocar imagem' : 'Enviar imagem'}
              </button>
              {room.hasCover && (
                <button
                  type="button"
                  onClick={() => deleteCover.mutate()}
                  disabled={deleteCover.isPending}
                  className="font-medium text-red-600 hover:underline disabled:opacity-60 dark:text-red-400"
                >
                  Remover imagem
                </button>
              )}
            </div>
            {(uploadCover.isError || deleteCover.isError) && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                Não foi possível atualizar a imagem. Use PNG, JPG ou WEBP.
              </p>
            )}
          </div>

          <Input
            label="Máximo de jogadores"
            type="number"
            min={MIN_PLAYERS}
            max={MAX_PLAYERS}
            value={maxPlayers}
            onChange={(event) => {
              setMaxPlayers(event.target.value);
              setMaxPlayersError(undefined);
            }}
            onWheel={(event) => event.currentTarget.blur()}
            error={fieldErrors['maxPlayers'] ?? maxPlayersError}
          />

          {generalError && (
            <p
              role="alert"
              className="rounded-md border border-red-300 bg-red-50 px-4 py-2.5 text-sm text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-400"
            >
              {generalError}
            </p>
          )}

          <div className="flex items-center justify-between gap-3">
            {confirmingDelete ? (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-600 dark:text-slate-400">Excluir?</span>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleteRoom.isPending}
                  className="font-medium text-red-600 hover:underline disabled:opacity-60 dark:text-red-400"
                >
                  Sim, excluir
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  className="text-slate-500 hover:underline dark:text-slate-400"
                >
                  Não
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="text-sm font-medium text-red-600 hover:underline dark:text-red-400"
              >
                Excluir sala
              </button>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                Cancelar
              </button>
              <Button type="submit" loading={updateRoom.isPending}>
                Salvar
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}