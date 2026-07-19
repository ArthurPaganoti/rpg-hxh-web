# Graph Report - .  (2026-07-19)

## Corpus Check
- 28 files · ~94,288 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 154 nodes · 194 edges · 12 communities (11 shown, 1 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.8)
- Token cost: 27,191 input · 0 output

## Community Hubs (Navigation)
- DOM / DOM.Iterable / ES2022
- CORS Requirement / Login Documentation /
- package.json / dependencies / react
- useLogin.ts / login() / useLogin()
- devDependencies / tailwindcss / @tailwin
- useRegister.ts / register() / useRegiste
- App.tsx / App() / providers.tsx
- router.tsx / RequireAuth() / AuthLayout.
- RoomsPage.tsx / RoomsPage() / ThemeToggl
- Godspeed / Hunter x Hunter Visual Theme 
- docs/initial_setup.md / CORS Requirement

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `rpg-hxh Backend API` - 7 edges
3. `Login Documentation` - 6 edges
4. `Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login)` - 6 edges
5. `Registration Flow (RegisterPage -> RegisterForm -> useRegister -> apiFetch POST /register)` - 6 edges
6. `scripts` - 5 edges
7. `Register Documentation` - 5 edges
8. `lib` - 4 edges
9. `Killua Godspeed Art Asset` - 4 edges
10. `useRegister()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Register Feature (README overview)` --conceptually_related_to--> `Registration Flow (RegisterPage -> RegisterForm -> useRegister -> apiFetch POST /register)`  [INFERRED]
  README.md → docs/register.md
- `html.dark default in index.html (pt-BR, Portal Hunter title, lightning favicon)` --implements--> `Theme System (ThemeProvider, dark default, Godspeed palette)`  [INFERRED]
  index.html → docs/login.md
- `Tech Stack (React 19, TypeScript strict, Vite, Tailwind 4, TanStack Query, React Router 7)` --conceptually_related_to--> `Theme System (ThemeProvider, dark default, Godspeed palette)`  [INFERRED]
  README.md → docs/login.md
- `Feature Slices Architecture` --conceptually_related_to--> `Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login)`  [INFERRED]
  README.md → docs/login.md
- `CORS Requirement (FRONTEND_ORIGIN + exposed Authorization header)` --references--> `rpg-hxh Backend API`  [EXTRACTED]
  docs/login.md → README.md

## Import Cycles
- None detected.

## Communities (12 total, 1 thin omitted)

### Community 0 - "DOM / DOM.Iterable / ES2022"
Cohesion: 0.08
Nodes (24): DOM, DOM.Iterable, ES2022, src, vite/client, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames (+16 more)

### Community 1 - "CORS Requirement / Login Documentation /"
Cohesion: 0.13
Nodes (23): CORS Requirement (FRONTEND_ORIGIN + exposed Authorization header), Login Documentation, Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login), Forgot Password Placeholder (inline notice, no backend endpoint, awaits planned email infrastructure), JWT Token in localStorage ('rpg-hxh:token'), Protected Routes (RequireAuth, /rooms requires token), Account Created Notice (LoginPage reads location.state.registered), ResponseDTO Envelope Unwrapping (apiFetch + ApiError) (+15 more)

### Community 2 - "package.json / dependencies / react"
Cohesion: 0.10
Nodes (19): dependencies, react, react-dom, react-router-dom, @tanstack/react-query, description, name, private (+11 more)

### Community 3 - "useLogin.ts / login() / useLogin()"
Cohesion: 0.22
Nodes (11): login(), useLogin(), ApiError, apiFetch(), ApiResponse, LoginDTO, RegisterDTO, ResponseDTO (+3 more)

### Community 4 - "devDependencies / tailwindcss / @tailwin"
Cohesion: 0.13
Nodes (15): devDependencies, tailwindcss, @tailwindcss/vite, @types/react, @types/react-dom, typescript, vite, @vitejs/plugin-react (+7 more)

### Community 5 - "useRegister.ts / register() / useRegiste"
Cohesion: 0.19
Nodes (7): register(), useRegister(), RegisterForm(), Button(), ButtonProps, Input(), InputProps

### Community 6 - "App.tsx / App() / providers.tsx"
Cohesion: 0.19
Nodes (9): App(), Providers(), queryClient, router, readInitialTheme(), Theme, ThemeContext, ThemeContextValue (+1 more)

### Community 7 - "router.tsx / RequireAuth() / AuthLayout."
Cohesion: 0.36
Nodes (4): AuthLayout(), AuthLayoutProps, LoginPage(), RegisterPage()

### Community 9 - "Godspeed / Hunter x Hunter Visual Theme "
Cohesion: 0.50
Nodes (5): Godspeed (Nen Ability), Hunter x Hunter Visual Theme, Killua Godspeed Art Asset, Killua Zoldyck (Character), Login Page Side Panel

### Community 10 - "docs/initial_setup.md / CORS Requirement"
Cohesion: 0.67
Nodes (3): docs/initial_setup.md, CORS Requirement (backend FRONTEND_ORIGIN=http://localhost:5173, SecurityConfig exposes Authorization header), VITE_API_URL env var (base URL of rpg-hxh API, default http://localhost:8080; only VITE_ prefixed vars exposed)

## Knowledge Gaps
- **53 isolated node(s):** `name`, `version`, `description`, `type`, `dev` (+48 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `devDependencies / tailwindcss / @tailwin` to `package.json / dependencies / react`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _53 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DOM / DOM.Iterable / ES2022` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `CORS Requirement / Login Documentation /` be split into smaller, more focused modules?**
  _Cohesion score 0.13405797101449277 - nodes in this community are weakly interconnected._
- **Should `package.json / dependencies / react` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `devDependencies / tailwindcss / @tailwin` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._