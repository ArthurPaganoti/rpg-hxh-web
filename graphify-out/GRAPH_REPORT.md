# Graph Report - .  (2026-07-19)

## Corpus Check
- 23 files · ~93,318 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 134 nodes · 171 edges · 11 communities
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- DOM / DOM.Iterable / ES2022
- docs/initial_setup.md / CORS Requirement
- devDependencies / tailwindcss / @tailwin
- App.tsx / App() / providers.tsx
- useLogin.ts / login() / useLogin()
- router.tsx / RequireAuth() / LoginForm()
- package.json / description / name
- dependencies / react / react-dom
- LoginForm.tsx / Button.tsx / Button()
- Godspeed / Hunter x Hunter Visual Theme 

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login -> setToken -> navigate /rooms)` - 8 edges
3. `docs/login.md` - 7 edges
4. `Backend API rpg-hxh (Spring Boot)` - 6 edges
5. `scripts` - 5 edges
6. `getToken()` - 5 edges
7. `ResponseDTO` - 4 edges
8. `lib` - 4 edges
9. `Killua Godspeed Art Asset` - 4 edges
10. `useLogin()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login -> setToken -> navigate /rooms)` --semantically_similar_to--> `Login Feature (POST /login, JWT from Authorization header, per-field validation errors)`  [INFERRED] [semantically similar]
  docs/login.md → README.md
- `Tech Stack (React 19, TypeScript strict, Vite, Tailwind 4, TanStack Query, React Router 7)` --conceptually_related_to--> `Theme System (ThemeProvider + useTheme, dark class on html, localStorage persistence, dark default)`  [INFERRED]
  README.md → docs/login.md
- `html.dark default in index.html (pt-BR, Portal Hunter title, lightning favicon)` --implements--> `Theme System (ThemeProvider + useTheme, dark class on html, localStorage persistence, dark default)`  [INFERRED]
  index.html → docs/login.md
- `docs/initial_setup.md` --cites--> `Backend API rpg-hxh (Spring Boot)`  [EXTRACTED]
  docs/initial_setup.md → README.md
- `CORS Requirement (backend FRONTEND_ORIGIN=http://localhost:5173, SecurityConfig exposes Authorization header)` --references--> `Backend API rpg-hxh (Spring Boot)`  [EXTRACTED]
  docs/initial_setup.md → README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Frontend-backend login contract: CORS FRONTEND_ORIGIN + Authorization header exposure + ResponseDTO envelope together enable the login flow** — docs_login_login_flow, docs_initial_setup_cors_frontend_origin, docs_login_response_dto_envelope [EXTRACTED 1.00]

## Communities (11 total, 0 thin omitted)

### Community 0 - "DOM / DOM.Iterable / ES2022"
Cohesion: 0.08
Nodes (24): DOM, DOM.Iterable, ES2022, src, vite/client, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames (+16 more)

### Community 1 - "docs/initial_setup.md / CORS Requirement"
Cohesion: 0.17
Nodes (18): docs/initial_setup.md, CORS Requirement (backend FRONTEND_ORIGIN=http://localhost:5173, SecurityConfig exposes Authorization header), VITE_API_URL env var (base URL of rpg-hxh API, default http://localhost:8080; only VITE_ prefixed vars exposed), docs/login.md, JWT read from Authorization response header (exposed via CORS), Token in localStorage ('rpg-hxh:token' via getToken/setToken/clearToken), Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login -> setToken -> navigate /rooms), Pending Work (register screen, gen:api replacing manual types, Vitest + Testing Library + MSW tests) (+10 more)

### Community 2 - "devDependencies / tailwindcss / @tailwin"
Cohesion: 0.13
Nodes (15): devDependencies, tailwindcss, @tailwindcss/vite, @types/react, @types/react-dom, typescript, vite, @vitejs/plugin-react (+7 more)

### Community 3 - "App.tsx / App() / providers.tsx"
Cohesion: 0.19
Nodes (9): App(), Providers(), queryClient, router, readInitialTheme(), Theme, ThemeContext, ThemeContextValue (+1 more)

### Community 4 - "useLogin.ts / login() / useLogin()"
Cohesion: 0.26
Nodes (8): login(), useLogin(), ApiError, ApiResponse, LoginDTO, ResponseDTO, ValidationErrors, setToken()

### Community 5 - "router.tsx / RequireAuth() / LoginForm()"
Cohesion: 0.23
Nodes (7): RequireAuth(), LoginForm(), LoginPage(), RoomsPage(), apiFetch(), ThemeToggle(), getToken()

### Community 6 - "package.json / description / name"
Cohesion: 0.18
Nodes (10): description, name, private, scripts, build, dev, gen:api, preview (+2 more)

### Community 7 - "dependencies / react / react-dom"
Cohesion: 0.22
Nodes (9): dependencies, react, react-dom, react-router-dom, @tanstack/react-query, react, react-dom, react-router-dom (+1 more)

### Community 8 - "LoginForm.tsx / Button.tsx / Button()"
Cohesion: 0.38
Nodes (4): Button(), ButtonProps, Input(), InputProps

### Community 9 - "Godspeed / Hunter x Hunter Visual Theme "
Cohesion: 0.50
Nodes (5): Godspeed (Nen Ability), Hunter x Hunter Visual Theme, Killua Godspeed Art Asset, Killua Zoldyck (Character), Login Page Side Panel

## Knowledge Gaps
- **48 isolated node(s):** `name`, `version`, `description`, `type`, `dev` (+43 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `devDependencies / tailwindcss / @tailwin` to `package.json / description / name`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies / react / react-dom` to `package.json / description / name`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login -> setToken -> navigate /rooms)` (e.g. with `VITE_API_URL env var (base URL of rpg-hxh API, default http://localhost:8080; only VITE_ prefixed vars exposed)` and `Login Feature (POST /login, JWT from Authorization header, per-field validation errors)`) actually correct?**
  _`Login Flow (LoginPage -> LoginForm -> useLogin -> apiFetch POST /login -> setToken -> navigate /rooms)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _48 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DOM / DOM.Iterable / ES2022` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `devDependencies / tailwindcss / @tailwin` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._