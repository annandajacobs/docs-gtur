---
sidebar_position: 1
sidebar_label: Visão geral
title: GTur — Sistema de Turismo de Maceió
description: Visão geral do GTur, sistema web de catálogo de passeios, mapa turístico e recomendação por linguagem natural para uma agência de turismo de Maceió.
---

# GTur — Sistema de Turismo de Maceió

![Praia de Maceió com jangadas](/img/capa-gtur.jpg)

O **GTur** nasceu da parceria com uma agência de turismo real e foi pensado como uma solução web sob medida. Ele vai além de um catálogo de passeios: funciona também como **guia turístico de Maceió** e como **ferramenta de recomendação personalizada** para os clientes.

## O que o sistema faz

| Funcionalidade | Descrição |
| --- | --- |
| Catálogo de passeios | Lista os passeios e combos vendidos pela agência, com preço, categoria e promoções ativas. |
| Mapa de pontos turísticos | Mostra no mapa os lugares de interesse, com endereço, fotos e avaliações. |
| Recomendação com NLP | O usuário descreve o que procura em texto livre e o sistema sugere os passeios mais adequados. |
| Favoritos e avaliações | Usuários logados salvam passeios e lugares e deixam notas e comentários. |
| Perfil de usuário | Cadastro, login, edição de dados e recuperação de senha. |
| Contato com a agência | A reserva é encaminhada para o WhatsApp da agência. |
| Maré e clima | Widget com a tábua de marés do dia, consultada em um serviço externo. |

## Tecnologias

- **Backend:** Python, Django 5.2 e Django REST Framework, com autenticação JWT em cookies.
- **Banco de dados:** PostgreSQL 16.
- **Frontend:** React 19 com Vite, Tailwind CSS e Leaflet para os mapas.
- **Recomendação:** modelo `paraphrase-multilingual-MiniLM-L12-v2`, da biblioteca Sentence Transformers.
- **Documentação da API:** OpenAPI gerada com drf-spectacular.

:::info[Código-fonte]
O sistema é composto por duas aplicações no mesmo repositório: `gtur_backend`, com a API REST, e `frontend_web/gtur_web`, com a interface web.
:::

## Para quem é esta documentação

- **Usuários e equipe de operação:** comecem pelo [Guia do Usuário](./guia-do-usuario/primeiros-passos.md) e pela página de [instalação](./guia-do-usuario/instalacao.mdx).
- **Desenvolvedores:** leiam a [Visão geral da arquitetura](./arquitetura/visao-geral.md), o [Modelo de dados](./arquitetura/modelo-de-dados.md) e a [Referência da API](./arquitetura/api-rest.md).
- **Quem quer entender a recomendação:** veja [Recomendação por texto livre](./guia-do-usuario/recomendacao-por-texto.md).
