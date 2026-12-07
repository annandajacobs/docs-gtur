---
sidebar_position: 2
title: Primeiros passos
description: Como criar uma conta, explorar passeios e lugares, favoritar e reservar no GTur.
---

# Primeiros passos

Este guia percorre o fluxo típico de um cliente da agência no site do GTur.

## Explorar sem login

A página inicial é pública. Sem criar conta, é possível:

- ver os **passeios** e **combos** disponíveis, com o preço atual e a promoção vigente;
- abrir a página de detalhes de um passeio, de um lugar ou de um combo;
- navegar pelo **mapa** (`/mapa`) e filtrar os pontos por categoria;
- consultar a **tábua de marés** do dia;
- usar a [recomendação por texto livre](./recomendacao-por-texto.md) em `/sugestao`.

## Criar conta e entrar

1. Acesse **Cadastro** (`/cadastro`) e informe e-mail, nome, sobrenome, telefone e senha.
2. A senha precisa ter **pelo menos 8 caracteres** e ser digitada duas vezes.
3. Entre em **Login** (`/login`) com e-mail e senha.

:::info[Sessão por cookies]
Depois do login, o navegador guarda a sessão em cookies protegidos (`HttpOnly`). O token de acesso vale 60 minutos e o token de renovação vale 14 dias.
:::

Esqueceu a senha? Use **Recuperar senha** (`/recuperar-senha`). O sistema envia as instruções de redefinição para o e-mail informado.

## Favoritos e avaliações

Com a conta ativa, cada passeio e cada lugar pode ser:

- **favoritado**, e depois consultado em **Favoritos** (`/favoritos`);
- **avaliado** com nota de 1 a 5 e um comentário opcional.

Na avaliação de lugares, além da nota geral, o usuário atribui notas de 1 a 5 para **segurança**, **acessibilidade**, **limpeza** e **custo-benefício**.

:::tip[Uma avaliação por item]
Cada usuário pode avaliar o mesmo passeio ou lugar apenas uma vez. Uma segunda tentativa é recusada com a mensagem de que o item já foi avaliado.
:::

## Reservar um passeio

O botão de reserva abre a página `/reservar/:id`, que monta uma mensagem com os dados do passeio e redireciona para o **WhatsApp da agência**. O pagamento e a confirmação são combinados diretamente com a equipe.

## Gerenciar a conta

Em **Perfil** (`/perfil`) o usuário atualiza nome, telefone e foto, altera a senha ou exclui a conta.

:::danger[Excluir conta é permanente]
A exclusão da conta apaga também os favoritos e as avaliações do usuário, porque eles são removidos em cascata no banco de dados.
:::
