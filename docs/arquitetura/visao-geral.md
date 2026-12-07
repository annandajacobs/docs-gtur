---
sidebar_position: 1
title: Visão geral da arquitetura
description: Camadas, módulos e fluxo de autenticação do GTur.
---

# Visão geral da arquitetura

O GTur segue uma arquitetura em **duas camadas** que se comunicam por uma API REST: um frontend em React e um backend em Django REST Framework, com dados no PostgreSQL.

```mermaid
flowchart LR
    U[Usuário] --> F[Frontend React + Vite]
    F -->|HTTP + cookies| A[API REST Django]
    A --> B[(PostgreSQL)]
    A --> R[Modelo de recomendação<br/>Sentence Transformers]
    A --> T[API de tábua de marés]
    A --> E[Brevo<br/>e-mails]
    F --> W[WhatsApp da agência]
```

## Backend

O backend fica em `gtur_backend` e é dividido em três aplicações Django, cada uma com a mesma organização interna (`models`, `serializers`, `views`, `admin`).

| Aplicação | Responsabilidade | Prefixo na API |
| --- | --- | --- |
| `core` | Usuários, login, logout, cadastro, renovação de token e recuperação de senha. | `/api/auth/` |
| `turismo` | Categorias, lugares, passeios, combos, promoções, marés e sugestões. | `/api/turismo/` |
| `interacoes` | Favoritos e avaliações de passeios e lugares. | `/api/interacoes/` |

Além delas, o projeto `config` guarda as configurações (`settings.py`), as rotas principais e a documentação OpenAPI. Regras que não pertencem a uma view ficam em `turismo/services/`: `sugestao_service.py` (recomendação) e `mare_service.py` (consulta de marés).

## Frontend

O frontend fica em `frontend_web/gtur_web` e usa React com React Router. As pastas principais são:

| Pasta | Conteúdo |
| --- | --- |
| `src/pages/` | Uma página por rota: início, mapa, detalhes, login, cadastro, perfil, favoritos, sugestão e reserva. |
| `src/components/` | Componentes reutilizáveis (cartões, carrossel, cabeçalho, rodapé, mapa, widget de marés). |
| `src/services/` | Funções que chamam a API, usando Axios com `withCredentials`. |
| `src/context/` e `src/hooks/` | Estado global da aplicação e hooks como `useFavorites`. |
| `src/tests/` | Testes com Vitest e Testing Library. |

## Autenticação

O login usa **JWT armazenado em cookies HttpOnly**, o que impede que scripts da página leiam o token. A classe `CookieJWTAuthentication` lê o token de acesso do cookie, e não do cabeçalho `Authorization`.

| Item | Valor |
| --- | --- |
| Token de acesso | Válido por 60 minutos |
| Token de renovação | Válido por 14 dias, com rotação e lista de bloqueio |
| Atributos dos cookies | `HttpOnly`, `SameSite=Lax` e `Secure` fora do modo de depuração |
| Permissão padrão | `IsAuthenticated` (as rotas públicas liberam o acesso explicitamente) |

:::info[Rotas públicas]
Listagens de passeios, lugares, categorias e combos, a consulta de marés, a recomendação e a listagem de avaliações são públicas. Favoritos e a criação de avaliações exigem login.
:::

Quando a API devolve `401`, o interceptor do Axios em `src/services/api.js` limpa os dados locais e redireciona o usuário para `/login`.

```javascript title="src/services/api.js" {2,6}
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
```

:::warning[Ponto de atenção: cookie de renovação]
No código, o cookie `refresh_token` é gravado com `path="/api/token/refresh/"`, enquanto a rota de renovação está publicada em `/api/auth/token/refresh/`. Como o navegador só envia o cookie para caminhos dentro do `path`, vale testar a renovação automática do token e, se necessário, alinhar os dois caminhos.
:::

## Qualidade e integração contínua

O repositório tem dois fluxos do GitHub Actions: o **CI Backend** roda o `pytest` com cobertura em Python 3.11, e o **CI Frontend** roda o `vitest` com cobertura em Node 20. A segurança pode ser verificada com `manage.py check --deploy`, `bandit`, `safety` e `npm audit`.

Para ver os campos de cada entidade, siga para o [modelo de dados](./modelo-de-dados.md); para os endpoints, consulte a [referência da API](./api-rest.md).
