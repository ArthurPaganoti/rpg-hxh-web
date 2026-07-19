# Graph Report - .  (2026-07-19)

## Corpus Check
- 37 files · ~96,194 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 187 nodes · 252 edges · 14 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.79)
- Token cost: 18,717 input · 0 output

## Community Hubs (Navigation)
- CORS Requirement / Login Documentation /
- DOM / DOM.Iterable / ES2022
- useCreateRoom.ts / useCreateRoom() / use
- package.json / dependencies / react
- useLogin.ts / login() / useLogin()
- devDependencies / tailwindcss / @tailwin
- router.tsx / RequireAuth() / useRegister
- App.tsx / App() / providers.tsx
- LoginForm.tsx / LoginForm() / Button.tsx
- CreateRoomDialog / Rooms Documentation /
- Godspeed / Hunter x Hunter Visual Theme 
- docs/initial_setup.md / CORS Requirement

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `RPG HxH Backend API` - 10 edges
3. `RoomResponseDTO` - 9 edges
4. `Login Documentation` - 6 edges
5. `Rooms Documentation` - 6 edges
6. `scripts` - 5 edges
7. `Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login)` - 5 edges
8. `Register Documentation` - 5 edges
9. `Registration Flow (RegisterPage -> RegisterForm -> useRegister -> apiFetch POST /register)` - 5 edges
10. `Feature Slices Architecture (src/features, src/shared, src/app)` - 5 edges

## Surprising Connections (you probably didn't know these)
- `html.dark default in index.html (pt-BR, Portal Hunter title, lightning favicon)` --implements--> `Theme System (ThemeProvider, dark default, Godspeed palette)`  [INFERRED]
  index.html → docs/login.md
- `CORS Requirement (FRONTEND_ORIGIN + exposed Authorization header)` --references--> `RPG HxH Backend API`  [EXTRACTED]
  docs/login.md → README.md
- `Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login)` --calls--> `RPG HxH Backend API`  [EXTRACTED]
  docs/login.md → README.md
- `Forgot Password Placeholder (inline notice, no backend endpoint, awaits planned email infrastructure)` --conceptually_related_to--> `RPG HxH Backend API`  [EXTRACTED]
  docs/login.md → README.md
- `Registration Flow (RegisterPage -> RegisterForm -> useRegister -> apiFetch POST /register)` --calls--> `RPG HxH Backend API`  [EXTRACTED]
  docs/register.md → README.md

## Import Cycles
- None detected.

## Communities (14 total, 0 thin omitted)

### Community 0 - "CORS Requirement / Login Documentation /"
Cohesion: 0.12
Nodes (25): CORS Requirement (FRONTEND_ORIGIN + exposed Authorization header), Login Documentation, Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login), Forgot Password Placeholder (inline notice, no backend endpoint, awaits planned email infrastructure), JWT Token in localStorage ('rpg-hxh:token'), Protected Routes (RequireAuth, /rooms requires token), Account Created Notice (LoginPage reads location.state.registered), ResponseDTO Envelope Unwrapping (apiFetch + ApiError) (+17 more)

### Community 1 - "DOM / DOM.Iterable / ES2022"
Cohesion: 0.08
Nodes (24): DOM, DOM.Iterable, ES2022, src, vite/client, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames (+16 more)

### Community 2 - "useCreateRoom.ts / useCreateRoom() / use"
Cohesion: 0.16
Nodes (11): useDeleteRoom(), useUpdateRoom(), CreateRoomDialog(), CreateRoomDialogProps, EditRoomDialog(), EditRoomDialogProps, RoomCard(), RoomCardProps (+3 more)

### Community 3 - "package.json / dependencies / react"
Cohesion: 0.10
Nodes (19): dependencies, react, react-dom, react-router-dom, @tanstack/react-query, description, name, private (+11 more)

### Community 4 - "useLogin.ts / login() / useLogin()"
Cohesion: 0.20
Nodes (13): login(), useLogin(), ApiError, apiFetch(), ApiResponse, LoginDTO, ResponseDTO, ValidationErrors (+5 more)

### Community 5 - "devDependencies / tailwindcss / @tailwin"
Cohesion: 0.13
Nodes (15): devDependencies, tailwindcss, @tailwindcss/vite, @types/react, @types/react-dom, typescript, vite, @vitejs/plugin-react (+7 more)

### Community 6 - "router.tsx / RequireAuth() / useRegister"
Cohesion: 0.22
Nodes (8): register(), useRegister(), AuthLayout(), AuthLayoutProps, RegisterForm(), LoginPage(), RegisterPage(), RegisterDTO

### Community 7 - "App.tsx / App() / providers.tsx"
Cohesion: 0.19
Nodes (9): App(), Providers(), queryClient, router, readInitialTheme(), Theme, ThemeContext, ThemeContextValue (+1 more)

### Community 8 - "LoginForm.tsx / LoginForm() / Button.tsx"
Cohesion: 0.24
Nodes (4): Button(), ButtonProps, Input(), InputProps

### Community 9 - "CreateRoomDialog / Rooms Documentation /"
Cohesion: 0.43
Nodes (7): CreateRoomDialog, Rooms Documentation, EditRoomDialog, isMaster Gating, Room Listing Flow, Pending Room Detail Screen, UserMenu

### Community 10 - "Godspeed / Hunter x Hunter Visual Theme "
Cohesion: 0.50
Nodes (5): Godspeed (Nen Ability), Hunter x Hunter Visual Theme, Killua Godspeed Art Asset, Killua Zoldyck (Character), Login Page Side Panel

### Community 12 - "docs/initial_setup.md / CORS Requirement"
Cohesion: 0.67
Nodes (3): docs/initial_setup.md, CORS Requirement (backend FRONTEND_ORIGIN=http://localhost:5173, SecurityConfig exposes Authorization header), VITE_API_URL env var (base URL of rpg-hxh API, default http://localhost:8080; only VITE_ prefixed vars exposed)

## Knowledge Gaps
- **57 isolated node(s):** `name`, `version`, `description`, `type`, `dev` (+52 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `devDependencies / tailwindcss / @tailwin` to `package.json / dependencies / react`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _57 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `CORS Requirement / Login Documentation /` be split into smaller, more focused modules?**
  _Cohesion score 0.12 - nodes in this community are weakly interconnected._
- **Should `DOM / DOM.Iterable / ES2022` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `package.json / dependencies / react` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `devDependencies / tailwindcss / @tailwin` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._