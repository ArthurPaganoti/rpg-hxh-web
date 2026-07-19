import { useState, type FormEvent } from 'react';
import { ApiError } from '../../../shared/api/client';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { useCreateRoom } from '../api/useCreateRoom';

interface CreateRoomDialogProps {
  open: boolean;
  onClose: () => void;
}

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 20;

export function CreateRoomDialog({ open, onClose }: CreateRoomDialogProps) {
  const [name, setName] = useState('');
  const [maxPlayers, setMaxPlayers] = useState('');
  const [maxPlayersError, setMaxPlayersError] = useState<string | undefined>();
  const { mutate, isPending, error, reset } = useCreateRoom();

  const apiError = error instanceof ApiError ? error : null;
  const fieldErrors = apiError?.validationErrors ?? {};
  const generalError =
    error && !apiError?.validationErrors ? (error.message || 'Erro ao criar sala') : null;

  if (!open) return null;

  function handleClose() {
    setName('');
    setMaxPlayers('');
    setMaxPlayersError(undefined);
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
        setMaxPlayersError(
          `O máximo de jogadores deve ser um número entre ${MIN_PLAYERS} e ${MAX_PLAYERS}`,
        );
        return;
      }
    }
    setMaxPlayersError(undefined);

    mutate(
      {
        name,
        ...(parsedMaxPlayers !== undefined ? { maxPlayers: parsedMaxPlayers } : {}),
      },
      { onSuccess: handleClose },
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

          <Input
            label="Máximo de jogadores (opcional, entre 2 e 20 — padrão 10)"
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
            <Button type="submit" loading={isPending}>
              Criar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}