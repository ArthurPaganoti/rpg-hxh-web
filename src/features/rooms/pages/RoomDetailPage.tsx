import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../../shared/components/Button';
import { ThemeToggle } from '../../../shared/components/ThemeToggle';
import { UserMenu } from '../../../shared/components/UserMenu';
import { useBanUser } from '../api/useBanUser';
import { useInviteLink } from '../api/useInviteLink';
import { useLeaveRoom } from '../api/useLeaveRoom';
import { useRoom } from '../api/useRoom';
import { useRoomBans } from '../api/useRoomBans';
import { useRoomCover } from '../api/useRoomCover';
import { useRemoveMember } from '../api/useRemoveMember';
import { useRevokeInvite } from '../api/useRevokeInvite';
import { useRoomMembers } from '../api/useRoomMembers';
import { useUnbanUser } from '../api/useUnbanUser';
import { BannedList } from '../components/BannedList';
import { EditRoomDialog } from '../components/EditRoomDialog';
import { MembersList } from '../components/MembersList';
import { SheetsSection } from '../components/SheetsSection';

export function RoomDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [editOpen, setEditOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmingLeave, setConfirmingLeave] = useState(false);

  const { data: room, isLoading: roomLoading, isError: roomError } = useRoom(id!);
  const { data: members, isLoading: membersLoading, isError: membersError } = useRoomMembers(id!);
  const invite = useInviteLink(id!);
  const leaveRoom = useLeaveRoom(id!);
  const removeMember = useRemoveMember(id!);
  const banUser = useBanUser(id!);
  const unbanUser = useUnbanUser(id!);
  const bans = useRoomBans(id!, room?.isMaster ?? false);
  const cover = useRoomCover(id!, room?.hasCover ?? false);
  const revokeInvite = useRevokeInvite(id!);
  const [revoked, setRevoked] = useState(false);

  if (roomError) {
    return <Navigate to="/rooms" replace />;
  }

  function handleCopyInvite() {
    invite.mutate(undefined, {
      onSuccess: async (inviteUrl) => {
        await navigator.clipboard.writeText(inviteUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      },
    });
  }

  function handleLeave() {
    leaveRoom.mutate(undefined, {
      onSuccess: () => navigate('/rooms'),
    });
  }

  function handleRevokeInvite() {
    revokeInvite.mutate(undefined, {
      onSuccess: () => {
        setCopied(false);
        setRevoked(true);
        setTimeout(() => setRevoked(false), 2500);
      },
    });
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-8">
      <header className="mb-8 flex items-center justify-between">
        <Link
          to="/rooms"
          className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
        >
          ← Suas salas
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <UserMenu />
        </div>
      </header>

      {roomLoading && (
        <p className="text-sm text-slate-600 dark:text-slate-400">Carregando sala…</p>
      )}

      {room && (
        <>
          {room.hasCover && cover.data && (
            <div className="mb-6 aspect-[16/9] w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
              <img src={cover.data} alt="" className="h-full w-full object-cover" />
            </div>
          )}

          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold">{room.name}</h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Mestre: {room.masterName} · {room.currentPlayers}/{room.maxPlayers} jogadores
              </p>
              {room.description && (
                <p className="mt-3 max-w-prose text-sm text-slate-700 dark:text-slate-300">
                  {room.description}
                </p>
              )}
            </div>
            {room.isMaster && (
              <button
                type="button"
                onClick={() => setEditOpen(true)}
                className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Editar sala
              </button>
            )}
            {!room.isMaster &&
              (confirmingLeave ? (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Sair?</span>
                  <button
                    type="button"
                    onClick={handleLeave}
                    disabled={leaveRoom.isPending}
                    className="font-medium text-red-600 hover:underline disabled:opacity-60 dark:text-red-400"
                  >
                    Sim, sair
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingLeave(false)}
                    className="text-slate-500 hover:underline dark:text-slate-400"
                  >
                    Não
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmingLeave(true)}
                  className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-slate-700 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  Sair da sala
                </button>
              ))}
          </div>

          {!room.isMaster && leaveRoom.isError && (
            <p role="alert" className="mb-6 text-sm text-red-600 dark:text-red-400">
              Não foi possível sair da sala. Tente novamente.
            </p>
          )}

          {room.isMaster && (
            <section className="mb-8 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-sm font-medium">Convite da sala</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Link válido por 8 horas. Apenas você pode gerá-lo.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRevokeInvite}
                    disabled={revokeInvite.isPending}
                    className="rounded-md border border-slate-300 px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60 dark:border-slate-700 dark:text-red-400 dark:hover:bg-red-500/10"
                  >
                    {revoked ? 'Revogado!' : 'Revogar'}
                  </button>
                  <Button type="button" onClick={handleCopyInvite} loading={invite.isPending}>
                    {copied ? 'Copiado!' : 'Copiar convite'}
                  </Button>
                </div>
              </div>
              {invite.isError && (
                <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
                  Não foi possível gerar o convite. Tente novamente.
                </p>
              )}
              {revokeInvite.isError && (
                <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
                  Não foi possível revogar o convite. Tente novamente.
                </p>
              )}
            </section>
          )}

          <section>
            <h2 className="mb-3 text-lg font-medium">Membros</h2>

            {membersLoading && (
              <p className="text-sm text-slate-600 dark:text-slate-400">Carregando membros…</p>
            )}

            {membersError && (
              <p className="rounded-md border border-red-300 bg-red-50 px-4 py-2.5 text-sm text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-400">
                Não foi possível carregar os membros da sala.
              </p>
            )}

            {members && members.length > 0 && (
              <MembersList
                members={members}
                canManage={room.isMaster}
                onRemove={(userId) => removeMember.mutate(userId)}
                onBan={(userId) => banUser.mutate(userId)}
                pendingId={
                  removeMember.isPending
                    ? (removeMember.variables ?? null)
                    : banUser.isPending
                      ? (banUser.variables ?? null)
                      : null
                }
              />
            )}

            {removeMember.isError && (
              <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
                Não foi possível remover o jogador. Tente novamente.
              </p>
            )}

            {banUser.isError && (
              <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
                Não foi possível banir o jogador. Tente novamente.
              </p>
            )}
          </section>

          <SheetsSection roomId={id!} isMaster={room.isMaster} />

          {room.isMaster && bans.data && bans.data.length > 0 && (
            <section className="mt-8">
              <h2 className="mb-3 text-lg font-medium">Banidos</h2>
              <BannedList
                bans={bans.data}
                onUnban={(userId) => unbanUser.mutate(userId)}
                unbanningId={unbanUser.isPending ? (unbanUser.variables ?? null) : null}
              />
              {unbanUser.isError && (
                <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
                  Não foi possível desbanir o jogador. Tente novamente.
                </p>
              )}
            </section>
          )}

          {editOpen && (
            <EditRoomDialog
              room={room}
              onClose={() => setEditOpen(false)}
            />
          )}
        </>
      )}
    </main>
  );
}
