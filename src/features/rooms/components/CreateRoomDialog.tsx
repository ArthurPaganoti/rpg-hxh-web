import { useRef, useState, type FormEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { ApiError, apiUpload } from '../../../shared/api/client';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { useCreateRoom } from '../api/useCreateRoom';

interface CreateRoomDialogProps {
  open: boolean;
  onClose: () => void;
}

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 10;

export function CreateRoomDialog({ open, onClose }: CreateRoomDialogProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [maxPlayers, setMaxPlayers] = useState('');
  const [maxPlayersError, setMaxPlayersError] = useState<string | undefined>();
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [savingCover, setSavingCover] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const { mutate, isPending, error, reset } = useCreateRoom();

  const apiError = error instanceof ApiError ? error : null;
  const fieldErrors = apiError?.validationErrors ?? {};
  const generalError =
    error && !apiError?.validationErrors ? (error.message || 'Erro ao criar sala') : null;

  if (!open) return null;

  function handleClose() {
    setName('');
    setDescription('');
    setMaxPlayers('');
    setMaxPlayersError(undefined);
    setCoverFile(null);
    reset();
    onClose();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    let parsedMaxPlayers: number | undefined;
    if (maxPlayers !== '') {
      parsedMaxPlayers = Number(maxPlayers);
      if (
        !Number.isInteger(parsedMaxPlayers) ||
        parsedMaxPlayers < MIN_PLAYERS ||
        parsedMaxPlayers > MAX_PLAYERS
      ) {
        setMaxPlayersError(`O número máximo de jogadores é ${MAX_PLAYERS}`);
        return;
      }
    }
    setMaxPlayersError(undefined);

    mutate(
      {
        name,
        ...(description.trim() ? { description: description.trim() } : {}),
        ...(parsedMaxPlayers !== undefined ? { maxPlayers: parsedMaxPlayers } : {}),
      },
      {
        onSuccess: async (room) => {
          if (coverFile && room) {
            try {
              setSavingCover(true);
              const formData = new FormData();
              formData.append('file', coverFile);
              await apiUpload<null>(`/rooms/${room.id}/cover`, formData);
              void queryClient.invalidateQueries({ queryKey: ['rooms'] });
            } catch {
              // Sala criada; falha só na capa não bloqueia o fluxo.
            } finally {
              setSavingCover(false);
            }
          }
          handleClose();
        },
      },
    );
  }

  return (
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-slate-950/60 px-6"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-room-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <h2 id="create-room-title" className="mb-5 text-lg font-semibold">
          Criar sala
        </h2>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <Input
            label="Nome da sala"
            type="text"
            placeholder="Sala do Gon"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={fieldErrors['name']}
          />

          <div>
            <label
              htmlFor="create-room-description"
              className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Descrição (opcional)
            </label>
            <textarea
              id="create-room-description"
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
              Imagem da sala (opcional)
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(event) => setCoverFile(event.target.files?.[0] ?? null)}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {coverFile ? 'Trocar imagem' : 'Escolher imagem'}
            </button>
            {coverFile && (
              <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">{coverFile.name}</span>
            )}
          </div>

          <Input
            label="Máximo de jogadores (opcional, padrão 10)"
            type="number"
            min={MIN_PLAYERS}
            max={MAX_PLAYERS}
            placeholder="10"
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

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-md px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              Cancelar
            </button>
            <Button type="submit" loading={isPending || savingCover}>
              Criar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
