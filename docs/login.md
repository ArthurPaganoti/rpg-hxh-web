# Login

Tela de autenticacao do RPG HxH Web, conectada ao endpoint `POST /login` da API rpg-hxh.

## Fluxo

```
LoginPage (features/auth/pages)
  └─ LoginForm (features/auth/components)
       └─ useLogin() (features/auth/api)
            └─ apiFetch('/login', POST { email, senha })  (shared/api/client)
                 ├─ sucesso: token lido do header Authorization (exposto via CORS)
                 │    ├─ setToken() -> localStorage 'rpg-hxh:token'
                 │    └─ navigate('/rooms')
                 └─ erro: ApiError
                      ├─ VALIDATION_ERROR -> content = { campo: mensagem } -> erro por campo
                      └─ BUSINESS_ERROR (401 credenciais invalidas) -> mensagem geral
```

## Componentes

| Arquivo | Responsabilidade |
|---------|------------------|
| `features/auth/pages/LoginPage.tsx` | Layout split: arte do Killua (Godspeed) + card do formulario; toggle de tema |
| `features/auth/components/LoginForm.tsx` | Campos email/senha, estados de erro e loading |
| `features/auth/api/useLogin.ts` | Mutation (TanStack Query): chama a API, salva o token, redireciona |
| `shared/api/client.ts` | `apiFetch`: base URL do `.env`, anexa JWT, desembrulha `ResponseDTO`, lanca `ApiError` |
| `shared/lib/auth.ts` | `getToken`/`setToken`/`clearToken` no localStorage |
| `shared/lib/theme.tsx` | `ThemeProvider` + `useTheme`: classe `dark` no `<html>`, persistencia em localStorage, padrao escuro |

## Decisoes

- **Token no localStorage** — simples e suficiente para o estagio; XSS e o trade-off aceito (documentar em ADR quando houver refresh token).
- **Tema padrao escuro** — identidade visual "Godspeed" (aura eletrica azul do Killua, acento amarelo dos olhos). Paleta custom `nen-*` e `spark-*` no Tailwind.
- **Rota protegida** — `/rooms` exige token (`RequireAuth` no router); `/` redireciona para `/login`.
- **CORS** — o backend precisa de `FRONTEND_ORIGIN=http://localhost:5173` e expor o header `Authorization` (implementado no SecurityConfig do rpg-hxh).

## Relacionados

- Tela de registro: ver `docs/register.md` (layout compartilhado via `AuthLayout`).
- Aviso de conta criada: LoginPage le `location.state.registered` vindo do registro.
- "Esqueci minha senha": aviso de funcionalidade em desenvolvimento (sem endpoint no backend).

## Pendencias

- `npm run gen:api` para substituir os tipos manuais de `shared/api/types.ts`.
- Testes (Vitest + Testing Library + MSW) — stack definida no CLAUDE.md, ainda nao instalada.