# Graph Report - .  (2026-08-01)

## Corpus Check
- 41 files · ~96,873 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 200 nodes · 273 edges · 15 communities (14 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.79)
- Token cost: 26,334 input · 0 output

## Community Hubs (Navigation)
- CORS Requirement / Login Documentation /
- DOM / DOM.Iterable / ES2022
- useRegister.ts / register() / useRegiste
- App.tsx / App() / providers.tsx
- package.json / dependencies / react
- useLogin.ts / login() / useLogin()
- devDependencies / tailwindcss / @tailwin
- useCreateRoom.ts / useCreateRoom() / use
- useInviteLink.ts / useInviteLink() / use
- CreateRoomDialog / Rooms Feature Documen
- Godspeed / Hunter x Hunter Visual Theme 
- docs/initial_setup.md / CORS Requirement
- CreateRoomDialog.tsx / CreateRoomDialog(

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `Backend API rpg-hxh (Spring Boot)` - 12 edges
3. `RoomResponseDTO` - 8 edges
4. `Login Documentation` - 6 edges
5. `scripts` - 5 edges
6. `Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login)` - 5 edges
7. `Register Documentation` - 5 edges
8. `Registration Flow (RegisterPage -> RegisterForm -> useRegister -> apiFetch POST /register)` - 5 edges
9. `Feature Slices Architecture` - 5 edges
10. `RoomDetailPage (/rooms/:id, navigable via RoomCard Link; room resolved from ['rooms'] query cache)` - 5 edges

## Surprising Connections (you probably didn't know these)
- `MembersList (GET /rooms/{id}/members via useRoomMembers, avatar with initial, join date, 'Mestre' badge)` --calls--> `Backend API rpg-hxh (Spring Boot)`  [EXTRACTED]
  docs/rooms.md → README.md
- `html.dark default in index.html (pt-BR, Portal Hunter title, lightning favicon)` --implements--> `Theme System (ThemeProvider, dark default, Godspeed palette)`  [INFERRED]
  index.html → docs/login.md
- `CORS Requirement (FRONTEND_ORIGIN + exposed Authorization header)` --references--> `Backend API rpg-hxh (Spring Boot)`  [EXTRACTED]
  docs/login.md → README.md
- `Rooms Feature Documentation` --documents--> `Rooms Feature (listing, creation, room detail with members, invite, edit/delete)`  [EXTRACTED]
  docs/rooms.md → README.md
- `Invite Copy Flow (Master-only section, useInviteLink mutation on GET /rooms/{id}/invite, URL copied to clipboard with feedback)` --calls--> `Backend API rpg-hxh (Spring Boot)`  [EXTRACTED]
  docs/rooms.md → README.md

## Import Cycles
- None detected.

## Communities (15 total, 1 thin omitted)

### Community 0 - "CORS Requirement / Login Documentation /"
Cohesion: 0.12
Nodes (25): CORS Requirement (FRONTEND_ORIGIN + exposed Authorization header), Login Documentation, Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login), Forgot Password Placeholder (inline notice, no backend endpoint, awaits planned email infrastructure), JWT Token in localStorage ('rpg-hxh:token'), Protected Routes (RequireAuth, /rooms requires token), Account Created Notice (LoginPage reads location.state.registered), ResponseDTO Envelope Unwrapping (apiFetch + ApiError) (+17 more)

### Community 1 - "DOM / DOM.Iterable / ES2022"
Cohesion: 0.08
Nodes (24): DOM, DOM.Iterable, ES2022, src, vite/client, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames (+16 more)

### Community 2 - "useRegister.ts / register() / useRegiste"
Cohesion: 0.12
Nodes (10): register(), useRegister(), AuthLayout(), AuthLayoutProps, RegisterForm(), RegisterDTO, Button(), ButtonProps (+2 more)

### Community 3 - "App.tsx / App() / providers.tsx"
Cohesion: 0.13
Nodes (12): App(), Providers(), queryClient, router, RoomCard(), RoomCardProps, RoomsPage(), readInitialTheme() (+4 more)

### Community 4 - "package.json / dependencies / react"
Cohesion: 0.10
Nodes (19): dependencies, react, react-dom, react-router-dom, @tanstack/react-query, description, name, private (+11 more)

### Community 5 - "useLogin.ts / login() / useLogin()"
Cohesion: 0.20
Nodes (13): login(), useLogin(), ApiError, apiFetch(), ApiResponse, LoginDTO, ResponseDTO, ValidationErrors (+5 more)

### Community 6 - "devDependencies / tailwindcss / @tailwin"
Cohesion: 0.13
Nodes (15): devDependencies, tailwindcss, @tailwindcss/vite, @types/react, @types/react-dom, typescript, vite, @vitejs/plugin-react (+7 more)

### Community 7 - "useCreateRoom.ts / useCreateRoom() / use"
Cohesion: 0.25
Nodes (7): useDeleteRoom(), useUpdateRoom(), EditRoomDialog(), EditRoomDialogProps, CreateRoomDTO, RoomResponseDTO, UpdateRoomDTO

### Community 8 - "useInviteLink.ts / useInviteLink() / use"
Cohesion: 0.31
Nodes (7): useInviteLink(), useRoomMembers(), MembersList(), MembersListProps, RoomDetailPage(), InviteResponseDTO, RoomMemberResponseDTO

### Community 9 - "CreateRoomDialog / Rooms Feature Documen"
Cohesion: 0.27
Nodes (10): CreateRoomDialog (useCreateRoom -> POST /rooms, invalidates ['rooms'] query), Rooms Feature Documentation, EditRoomDialog (master modal opened from room detail page: rename, adjust max 2-10 with 409 guard, delete with inline confirmation; PATCH/DELETE /rooms/{id}), Invite Copy Flow (Master-only section, useInviteLink mutation on GET /rooms/{id}/invite, URL copied to clipboard with feedback), isMaster Gating for Master Actions, Rooms Listing Flow (RoomsPage + useMyRooms -> GET /rooms), MembersList (GET /rooms/{id}/members via useRoomMembers, avatar with initial, join date, 'Mestre' badge), Pending Work (room detail page implemented; remaining: account editing awaiting backend, SSE realtime chat/events per backend ADRs 005/007) (+2 more)

### Community 10 - "Godspeed / Hunter x Hunter Visual Theme "
Cohesion: 0.50
Nodes (5): Godspeed (Nen Ability), Hunter x Hunter Visual Theme, Killua Godspeed Art Asset, Killua Zoldyck (Character), Login Page Side Panel

### Community 12 - "docs/initial_setup.md / CORS Requirement"
Cohesion: 0.67
Nodes (3): docs/initial_setup.md, CORS Requirement (backend FRONTEND_ORIGIN=http://localhost:5173, SecurityConfig exposes Authorization header), VITE_API_URL env var (base URL of rpg-hxh API, default http://localhost:8080; only VITE_ prefixed vars exposed)

## Knowledge Gaps
- **56 isolated node(s):** `name`, `version`, `description`, `type`, `dev` (+51 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Backend API rpg-hxh (Spring Boot)` connect `CORS Requirement / Login Documentation /` to `CreateRoomDialog / Rooms Feature Documen`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies / tailwindcss / @tailwin` to `package.json / dependencies / react`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _56 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `CORS Requirement / Login Documentation /` be split into smaller, more focused modules?**
  _Cohesion score 0.12 - nodes in this community are weakly interconnected._
- **Should `DOM / DOM.Iterable / ES2022` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `useRegister.ts / register() / useRegiste` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Should `App.tsx / App() / providers.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12857142857142856 - nodes in this community are weakly interconnected._