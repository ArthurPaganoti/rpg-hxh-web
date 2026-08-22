import { useRef, useState } from 'react';
import { Button } from '../../../shared/components/Button';
import { useDeleteSheet } from '../api/useDeleteSheet';
import { useDownloadSheet } from '../api/useDownloadSheet';
import { useSheets } from '../api/useSheets';
import { useUploadSheet } from '../api/useUploadSheet';
import { useViewSheet } from '../api/useViewSheet';

const ACCEPTED = '.pdf,.doc,.docx,.odt';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface SheetsSectionProps {
  roomId: string;
  isMaster: boolean;
}

export function SheetsSection({ roomId, isMaster }: SheetsSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const { data: sheets, isLoading, isError } = useSheets(roomId);
  const uploadSheet = useUploadSheet(roomId);
  const downloadSheet = useDownloadSheet(roomId);
  const viewSheet = useViewSheet(roomId);
  const deleteSheet = useDeleteSheet(roomId);

  const mySheet = sheets?.find((sheet) => sheet.isMine);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      uploadSheet.mutate(file);
    }
    event.target.value = '';
  }

  return (
    <section className="mt-8">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-medium">Fichas</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isMaster
              ? 'Você vê as fichas de todos os jogadores.'
              : 'Só você tem acesso à sua ficha.'}
          </p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED}
          className="hidden"
          onChange={handleFileChange}
        />
        <Button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          loading={uploadSheet.isPending}
        >
          {mySheet ? 'Substituir ficha' : 'Enviar ficha'}
        </Button>
      </div>

      <p className="mb-3 text-xs text-slate-400 dark:text-slate-500">
        PDF, DOC, DOCX ou ODT · até 50MB
      </p>

      {uploadSheet.isError && (
        <p role="alert" className="mb-3 text-sm text-red-600 dark:text-red-400">
          Não foi possível enviar a ficha. Verifique o tipo e o tamanho do arquivo.
        </p>
      )}

      {isLoading && (
        <p className="text-sm text-slate-600 dark:text-slate-400">Carregando fichas…</p>
      )}

      {isError && (
        <p className="rounded-md border border-red-300 bg-red-50 px-4 py-2.5 text-sm text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-400">
          Não foi possível carregar as fichas.
        </p>
      )}

      {sheets && sheets.length === 0 && (
        <div className="rounded-lg border border-dashed border-slate-300 px-6 py-8 text-center dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {isMaster
              ? 'Nenhum jogador enviou ficha ainda.'
              : 'Você ainda não enviou sua ficha.'}
          </p>
        </div>
      )}

      {sheets && sheets.length > 0 && (
        <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {sheets.map((sheet) => (
            <li key={sheet.userId} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {sheet.fileName}
                  {sheet.isMine && (
                    <span className="ml-2 text-xs text-slate-400 dark:text-slate-500">(sua)</span>
                  )}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {sheet.ownerName} · {formatBytes(sheet.sizeBytes)}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3 text-sm">
                <button
                  type="button"
                  onClick={() => viewSheet.mutate(sheet.userId)}
                  disabled={viewSheet.isPending}
                  aria-label={`Visualizar ficha de ${sheet.ownerName}`}
                  title="Visualizar"
                  className="text-slate-500 transition-colors hover:text-nen-600 disabled:opacity-60 dark:text-slate-400 dark:hover:text-nen-400"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => downloadSheet.mutate(sheet.userId)}
                  disabled={downloadSheet.isPending}
                  className="font-medium text-nen-600 hover:underline disabled:opacity-60 dark:text-nen-400"
                >
                  Baixar
                </button>
                {sheet.isMine &&
                  (confirmingDelete ? (
                    <span className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          deleteSheet.mutate(undefined, { onSuccess: () => setConfirmingDelete(false) });
                        }}
                        disabled={deleteSheet.isPending}
                        className="font-medium text-red-600 hover:underline disabled:opacity-60 dark:text-red-400"
                      >
                        Excluir?
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingDelete(false)}
                        className="text-slate-500 hover:underline dark:text-slate-400"
                      >
                        Não
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmingDelete(true)}
                      className="font-medium text-red-600 hover:underline dark:text-red-400"
                    >
                      Excluir
                    </button>
                  ))}
              </div>
            </li>
          ))}
        </ul>
      )}

      {downloadSheet.isError && (
        <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
          Não foi possível baixar a ficha. Tente novamente.
        </p>
      )}

      {viewSheet.isError && (
        <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
          Não foi possível abrir a visualização. Verifique o bloqueador de pop-ups.
        </p>
      )}
    </section>
  );
}