---
sidebar_position: 3
title: Referência da API REST
description: Endpoints do backend do GTur, com método, permissão e finalidade.
---

# Referência da API REST

Todas as rotas ficam sob o endereço do backend (por padrão `http://localhost:8000`). A documentação interativa, gerada pelo drf-spectacular, está disponível em três formatos:

| Recurso | Caminho |
| --- | --- |
| Swagger UI | `/api/docs/` |
| ReDoc | `/api/redoc/` |
| Esquema OpenAPI | `/api/schema/` |

:::tip[Experimente pelo Swagger]
Em `/api/docs/` é possível testar as rotas públicas direto no navegador, sem escrever código.
:::

## Autenticação — `/api/auth/`

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| POST | `cadastrar/` | Público | Cria uma conta. |
| POST | `login/` | Público | Autentica e grava os cookies de sessão. |
| POST | `logout/` | Logado | Encerra a sessão. |
| POST | `token/refresh/` | Público | Renova o token de acesso a partir do cookie de renovação. |
| GET | `dados/` | Logado | Dados do usuário autenticado. |
| PATCH | `atualizar-cadastro/` | Logado | Atualiza os dados do perfil. |
| PATCH | `alterar-senha/` | Logado | Altera a senha. |
| POST | `password-reset/` | Público | Solicita a recuperação de senha. |
| POST | `password-reset-confirm/<uidb64>/<token>/` | Público | Define a nova senha. |
| DELETE | `deletar-conta/` | Logado | Exclui a conta. |

Exemplo de cadastro e de login:

```bash title="Cadastro e login com curl" {1,10}
curl -X POST http://localhost:8000/api/auth/cadastrar/ \
  -H "Content-Type: application/json" \
  -d '{"email":"ana@exemplo.com","first_name":"Ana","last_name":"Silva",
       "telefone":"82999990000","senha":"minhasenha123",
       "confirmar_senha":"minhasenha123"}'

# O login devolve a sessão em cookies HttpOnly; -c salva o cookie em um arquivo
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" -c cookies.txt \
  -d '{"email":"ana@exemplo.com","senha":"minhasenha123"}'
```

## Turismo — `/api/turismo/`

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| GET | `passeios/` | Público | Lista os passeios. |
| GET | `passeios/<id>/` | Público | Detalhes de um passeio. |
| GET | `passeios/categoria/<id>/` | Público | Passeios de uma categoria. |
| GET | `lugares/` | Público | Lista os lugares, com categoria e fotos. |
| GET | `lugares/<id>/` | Público | Detalhes de um lugar. |
| GET | `lugares/categoria/<id>/` | Público | Lugares de uma categoria. |
| GET | `categorias/` | Público | Lista as categorias. |
| GET | `combos/` | Público | Lista os combos. |
| GET | `combos/<id>/` | Público | Detalhes de um combo. |
| GET | `mare/?lat=&lon=&estado=` | Público | Tábua de marés do dia. |
| POST | `sugestoes/` | Público | Recomendação por texto livre. |

### Recomendação

O corpo da requisição tem um único campo, `busca`. Se ele estiver vazio, a API responde `400`.

```json title="POST /api/turismo/sugestoes/" {2}
{
  "busca": "quero um lugar tranquilo para relaxar com a família"
}
```

```json title="Resposta 200" {2-4}
{
  "sugestoes": [
    { "id": 17, "nome": "City Tour em Maceió", "score": 0.52 }
  ]
}
```

### Marés

A rota consulta um serviço externo de tábua de marés. Os códigos de erro indicam onde ocorreu a falha:

| Código | Significado |
| --- | --- |
| 400 | Faltam `lat`, `lon` ou `estado`, ou os valores não são numéricos. |
| 502 | O serviço externo respondeu com erro. |
| 504 | O serviço externo demorou mais de 7 segundos. |
| 500 | Erro interno inesperado. |

## Interações — `/api/interacoes/`

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| GET | `favoritos/lugares/` | Logado | Lugares favoritos do usuário. |
| POST | `favoritos/lugares/<id>/adicionar/` | Logado | Favorita um lugar. |
| DELETE | `favoritos/lugares/<id>/remover/` | Logado | Remove o favorito de um lugar. |
| GET | `favoritos/passeios/` | Logado | Passeios favoritos do usuário. |
| POST | `favoritos/passeios/<id>/adicionar/` | Logado | Favorita um passeio. |
| DELETE | `favoritos/passeios/<id>/remover/` | Logado | Remove o favorito de um passeio. |
| GET | `avaliacoes/lugares/<id>/` | Público | Avaliações de um lugar. |
| POST | `avaliacoes/lugares/criar/` | Logado | Avalia um lugar. |
| GET | `avaliacoes/lugares/minhas/` | Logado | Avaliações de lugares feitas pelo usuário. |
| GET | `avaliacoes/passeios/<id>/` | Público | Avaliações de um passeio. |
| POST | `avaliacoes/passeios/criar/` | Logado | Avalia um passeio. |
| GET | `avaliacoes/passeios/minhas/` | Logado | Avaliações de passeios feitas pelo usuário. |

:::warning[Rotas logadas dependem do cookie]
Como a autenticação lê o token do cookie, clientes HTTP precisam reenviar os cookies recebidos no login (por exemplo, `-b cookies.txt` no curl) e, em navegadores, usar `withCredentials`. Veja a [visão geral da arquitetura](./visao-geral.md) para entender o fluxo.
:::
