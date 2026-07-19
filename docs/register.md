# Registro

Tela de criacao de conta, conectada ao `POST /register` da API rpg-hxh.

## Fluxo

```
RegisterPage (features/auth/pages)
  └─ RegisterForm (features/auth/components)
       └─ useRegister() (features/auth/api)
            └─ apiFetch('/register', POST { name, email, senha, confirmacaoSenha })
                 ├─ sucesso: navigate('/login', { state: { registered: true } })
                 │    └─ LoginPage exibe aviso "Conta criada com sucesso"
                 └─ erro: ApiError
                      ├─ VALIDATION_ERROR -> erros por campo (name, email, senha, confirmacaoSenha)
                      └─ BUSINESS_ERROR -> mensagem geral (email/nome ja cadastrado)
```

## Regras (validadas pelo backend)

- `name`: 3 a 100 caracteres, unico
- `email`: formato valido, unico
- `senha`: minimo 8 caracteres, maiuscula, minuscula e caractere especial (`@ValidPassword`)
- `confirmacaoSenha`: igual a `senha` (`@PasswordMatch`)

O front nao duplica as regras — envia e renderiza os erros por campo retornados pela API.

## Componentes

| Arquivo | Responsabilidade |
|---------|------------------|
| `features/auth/pages/RegisterPage.tsx` | Layout via `AuthLayout`, link de volta para o login |
| `features/auth/components/RegisterForm.tsx` | 4 campos com erros por campo e loading |
| `features/auth/api/useRegister.ts` | Mutation: registra e redireciona para `/login` com aviso |
| `features/auth/components/AuthLayout.tsx` | Layout compartilhado login/registro (arte + painel do form + ThemeToggle) |

## Esqueci minha senha

Link presente na tela de login, abaixo de "Nao tem conta?". O backend ainda nao possui endpoint de recuperacao — ao clicar, exibe aviso de funcionalidade em desenvolvimento. Quando o backend implementar (depende da infraestrutura de email planejada), o link vira rota propria.