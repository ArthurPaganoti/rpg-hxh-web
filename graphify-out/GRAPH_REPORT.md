# Graph Report - .  (2026-07-19)

## Corpus Check
- 34 files · ~95,518 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 176 nodes · 243 edges · 13 communities
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.8)
- Token cost: 24,186 input · 0 output

## Community Hubs (Navigation)
- CORS Requirement / Login Documentation /
- DOM / DOM.Iterable / ES2022
- package.json / dependencies / react
- useCreateRoom.ts / useCreateRoom() / use
- useLogin.ts / login() / useLogin()
- devDependencies / tailwindcss / @tailwin
- App.tsx / App() / providers.tsx
- useRegister.ts / register() / useRegiste
- router.tsx / RequireAuth() / router
- Godspeed / Hunter x Hunter Visual Theme 
- docs/initial_setup.md / CORS Requirement

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `RPG HxH Backend API` - 13 edges
3. `Login Documentation` - 6 edges
4. `scripts` - 5 edges
5. `Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login)` - 5 edges
6. `Register Documentation` - 5 edges
7. `Registration Flow (RegisterPage -> RegisterForm -> useRegister -> apiFetch POST /register)` - 5 edges
8. `RoomResponseDTO` - 5 edges
9. `Feature Slices Architecture (src/features, src/shared, src/app)` - 5 edges
10. `Rooms Feature Documentation` - 5 edges

## Surprising Connections (you probably didn't know these)
- `html.dark default in index.html (pt-BR, Portal Hunter title, lightning favicon)` --implements--> `Theme System (ThemeProvider, dark default, Godspeed palette)`  [INFERRED]
  index.html → docs/login.md
- `CORS Requirement (FRONTEND_ORIGIN + exposed Authorization header)` --references--> `RPG HxH Backend API`  [EXTRACTED]
  docs/login.md → README.md
- `Rooms Feature Documentation` --implements--> `Rooms Feature (GET /rooms listing, POST /rooms create modal, user menu with logout)`  [INFERRED]
  docs/rooms.md → README.md
- `User Menu (avatar with email initial from JWT sub claim, disabled 'Editar conta', client-side logout clearing token; rationale: getUserEmail() decodes JWT to avoid a /me endpoint the backend lacks; logout is client-side because sessions expire via Redis TTL; account editing awaits backend endpoints)` --conceptually_related_to--> `Shared Layer (HTTP client with JWT + ResponseDTO envelope, dumb UI components, auth/theme libs)`  [INFERRED]
  docs/rooms.md → README.md
- `Pending: Room Detail Screen (details, members, invite) and Account Editing` --references--> `RPG HxH Backend API`  [EXTRACTED]
  docs/rooms.md → README.md

## Import Cycles
- None detected.

## Communities (13 total, 0 thin omitted)

### Community 0 - "CORS Requirement / Login Documentation /"
Cohesion: 0.11
Nodes (30): CORS Requirement (FRONTEND_ORIGIN + exposed Authorization header), Login Documentation, Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login), Forgot Password Placeholder (inline notice, no backend endpoint, awaits planned email infrastructure), JWT Token in localStorage ('rpg-hxh:token'), Protected Routes (RequireAuth, /rooms requires token), Account Created Notice (LoginPage reads location.state.registered), ResponseDTO Envelope Unwrapping (apiFetch + ApiError) (+22 more)

### Community 1 - "DOM / DOM.Iterable / ES2022"
Cohesion: 0.08
Nodes (24): DOM, DOM.Iterable, ES2022, src, vite/client, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames (+16 more)

### Community 2 - "package.json / dependencies / react"
Cohesion: 0.10
Nodes (19): dependencies, react, react-dom, react-router-dom, @tanstack/react-query, description, name, private (+11 more)

### Community 3 - "useCreateRoom.ts / useCreateRoom() / use"
Cohesion: 0.20
Nodes (12): useCreateRoom(), useMyRooms(), CreateRoomDialog(), CreateRoomDialogProps, RoomCard(), RoomCardProps, RoomsPage(), CreateRoomDTO (+4 more)

### Community 4 - "useLogin.ts / login() / useLogin()"
Cohesion: 0.20
Nodes (13): login(), useLogin(), ApiError, apiFetch(), ApiResponse, LoginDTO, ResponseDTO, ValidationErrors (+5 more)

### Community 5 - "devDependencies / tailwindcss / @tailwin"
Cohesion: 0.13
Nodes (15): devDependencies, tailwindcss, @tailwindcss/vite, @types/react, @types/react-dom, typescript, vite, @vitejs/plugin-react (+7 more)

### Community 6 - "App.tsx / App() / providers.tsx"
Cohesion: 0.21
Nodes (8): App(), Providers(), queryClient, readInitialTheme(), Theme, ThemeContext, ThemeContextValue, ThemeProvider()

### Community 7 - "useRegister.ts / register() / useRegiste"
Cohesion: 0.24
Nodes (5): register(), useRegister(), RegisterForm(), Input(), InputProps

### Community 8 - "router.tsx / RequireAuth() / router"
Cohesion: 0.31
Nodes (5): router, AuthLayout(), AuthLayoutProps, LoginPage(), RegisterPage()

### Community 9 - "Godspeed / Hunter x Hunter Visual Theme "
Cohesion: 0.50
Nodes (5): Godspeed (Nen Ability), Hunter x Hunter Visual Theme, Killua Godspeed Art Asset, Killua Zoldyck (Character), Login Page Side Panel

### Community 11 - "docs/initial_setup.md / CORS Requirement"
Cohesion: 0.67
Nodes (3): docs/initial_setup.md, CORS Requirement (backend FRONTEND_ORIGIN=http://localhost:5173, SecurityConfig exposes Authorization header), VITE_API_URL env var (base URL of rpg-hxh API, default http://localhost:8080; only VITE_ prefixed vars exposed)

## Knowledge Gaps
- **54 isolated node(s):** `name`, `version`, `description`, `type`, `dev` (+49 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `devDependencies / tailwindcss / @tailwin` to `package.json / dependencies / react`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _54 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `CORS Requirement / Login Documentation /` be split into smaller, more focused modules?**
  _Cohesion score 0.1053763440860215 - nodes in this community are weakly interconnected._
- **Should `DOM / DOM.Iterable / ES2022` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `package.json / dependencies / react` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `devDependencies / tailwindcss / @tailwin` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._