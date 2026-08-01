# Salas

Tela pos-login (`/rooms`, rota protegida): listagem das salas do usuario e criacao de novas salas.

## Fluxo

```
RoomsPage (features/rooms/pages)
  ├─ useMyRooms()      -> GET /rooms  (salas onde o usuario e mestre ou jogador)
  ├─ CreateRoomDialog  -> useCreateRoom() -> POST /rooms { name, maxPlayers? }
  │     └─ sucesso: invalida a query ['rooms'] -> lista atualiza sozinha
  └─ Header: ThemeToggle + UserMenu
```

## Componentes

| Arquivo | Responsabilidade |
|---------|------------------|
| `features/rooms/pages/RoomsPage.tsx` | Header, botao "Criar sala", estados de loading/erro/vazio, grid de cards |
| `features/rooms/components/RoomCard.tsx` | Card navegavel (Link para /rooms/:id): nome, mestre, ocupacao, data |
| `features/rooms/pages/RoomDetailPage.tsx` | Tela da sala: cabecalho com dados, secao de convite (Master-only, botao "Copiar convite" com clipboard e feedback), lista de membros, botao "Editar sala" (Master-only) |
| `features/rooms/components/MembersList.tsx` | Lista de membros com avatar (inicial), data de entrada e badge "Mestre" |
| `features/rooms/api/useRoomMembers.ts` | Query `['rooms', id, 'members']` no GET /rooms/{id}/members |
| `features/rooms/api/useInviteLink.ts` | Mutation no GET /rooms/{id}/invite; URL copiada para o clipboard |
| `features/rooms/components/EditRoomDialog.tsx` | Modal do Mestre (aberto na tela da sala): renomear, ajustar maximo (2-10, 409 se menor que jogadores atuais) e excluir com confirmacao inline |
| `features/rooms/api/useUpdateRoom.ts` / `useDeleteRoom.ts` | Mutations PATCH/DELETE /rooms/{id} com invalidacao da listagem |
| `features/rooms/components/CreateRoomDialog.tsx` | Modal com nome + maximo de jogadores (opcional, 2-10); erros por campo da API |
| `features/rooms/api/useMyRooms.ts` | Query `['rooms']` no GET /rooms |
| `features/rooms/api/useCreateRoom.ts` | Mutation no POST /rooms com invalidacao da listagem |
| `shared/components/UserMenu.tsx` | Avatar com inicial do email (decodificado do JWT), menu: email, "Editar conta" (aguarda endpoint), "Sair" (limpa token e volta ao login) |

## Decisoes

- **Email do usuario via JWT** — `getUserEmail()` decodifica o payload do token (claim `sub`); evita um endpoint /me que o backend ainda nao tem.
- **"Editar conta" desabilitado** — o backend nao possui endpoints de edicao de usuario; o item existe no menu como destino planejado.
- **Logout client-side** — limpa o token local; o backend nao tem endpoint de logout (sessao expira pelo TTL do Redis).

## Decisao: dados da sala na tela de detalhe

Nao existe `GET /rooms/{id}` no backend; a tela de detalhe encontra a sala no cache da query `['rooms']` (useMyRooms). Se a sala nao esta na lista do usuario (nao-membro, sala deletada), redireciona para /rooms — o que tambem cobre o pos-exclusao. Se um dia a tela precisar de dados alem da listagem, criar o endpoint de detalhe no backend.

## Decisao: acoes de Mestre

O backend calcula `isMaster` por requisicao no `RoomResponseDTO`; o front nunca infere mastership por nome. O lapis de edicao so aparece quando `isMaster === true` — e o backend continua validando via `findRoomAsMaster` (a UI esconde, o servidor garante).

## Pendencias

- Edicao de conta (aguarda backend).
- Chat/eventos em tempo real na tela da sala (SSE — ADRs 005/007 do backend).