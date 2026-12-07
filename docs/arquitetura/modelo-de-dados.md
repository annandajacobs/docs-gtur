---
sidebar_position: 2
title: Modelo de dados
description: Entidades, relacionamentos e regras de negócio do banco de dados do GTur.
---

# Modelo de dados

O diagrama abaixo resume as entidades do banco e como elas se relacionam. Os atributos mostrados são os principais; a lista completa está nos arquivos `models/` de cada aplicação.

```mermaid
erDiagram
    USUARIO ||--o{ FAVORITO_LUGAR : favorita
    USUARIO ||--o{ FAVORITO_PASSEIO : favorita
    USUARIO ||--o{ AVALIACAO_LUGAR : avalia
    USUARIO ||--o{ AVALIACAO_PASSEIO : avalia
    CATEGORIA ||--o{ LUGAR : classifica
    CATEGORIA ||--o{ PASSEIO : classifica
    LUGAR ||--o{ PASSEIO : recebe
    LUGAR ||--o{ FOTO_LUGAR : possui
    PASSEIO ||--o{ FOTO_PASSEIO : possui
    COMBO }o--o{ PASSEIO : agrupa
    PROMOCAO ||--o{ PROMOCAO_PASSEIO : aplica
    PROMOCAO ||--o{ PROMOCAO_COMBO : aplica
    PASSEIO ||--o{ PROMOCAO_PASSEIO : recebe
    COMBO ||--o{ PROMOCAO_COMBO : recebe
    PASSEIO {
        string nome
        decimal preco
        boolean ativo
    }
    LUGAR {
        string nome
        string endereco
        float latitude
        float longitude
    }
    PROMOCAO {
        string nome
        string tipo
        datetime data_inicio
        datetime data_fim
    }
```

## Principais entidades

| Entidade | Aplicação | Campos importantes |
| --- | --- | --- |
| `Usuario` | `core` | `email` (único, usado no login), `telefone`, `foto`. Estende o usuário padrão do Django. |
| `Categoria` | `turismo` | `nome` (único). |
| `Lugar` | `turismo` | `nome`, `descricao`, `endereco`, `latitude`, `longitude`, `categoria`. |
| `Passeio` | `turismo` | `nome`, `descricao`, `preco`, `ativo`, `categoria`, `lugar`. |
| `Combo` | `turismo` | `nome`, `descricao`, `ativo` e uma lista de passeios. |
| `Promocao` | `turismo` | `nome`, `tipo` (passeio ou combo), `ativo`, `data_inicio`, `data_fim`. |
| `PromocaoPasseio` e `PromocaoCombo` | `turismo` | Ligam uma promoção a um passeio ou combo, com `tipo_desconto` e `valor_desconto`. |
| `FotoLugar` e `FotoPasseio` | `turismo` | `imagem` e a referência ao lugar ou passeio. |
| `FavoritoLugar` e `FavoritoPasseio` | `interacoes` | Ligam um usuário a um lugar ou passeio. |
| `AvaliacaoLugar` e `AvaliacaoPasseio` | `interacoes` | `nota` de 1 a 5, `comentario` e, nos lugares, quatro notas por critério. |

## Regras de negócio

### Preço atual e promoções

O preço exibido ao cliente não é o campo `preco` diretamente, e sim a propriedade `preco_atual`. Ela procura uma promoção **ativa e dentro do período** e, se houver, devolve o valor com desconto.

```python title="turismo/models/promocao_passeio.py" {4-5,7-8}
@property
def valor_final(self):
    preco = self.passeio.preco

    if self.tipo_desconto == self.TipoDesconto.PORCENTAGEM:
        return preco - (preco * (self.valor_desconto / Decimal("100")))

    if self.tipo_desconto == self.TipoDesconto.FIXO:
        return preco - self.valor_desconto

    return preco
```

O preço de um **combo** (`preco_original`) é a soma dos preços dos passeios que ele contém, e a promoção do combo é aplicada sobre essa soma.

### Validações

- A data de término de uma promoção não pode ser anterior à de início.
- Uma promoção de passeio só pode ser vinculada a promoções do tipo **passeio**.
- O desconto deve ser maior que zero; em porcentagem, não pode passar de 100%; em valor fixo, não pode superar o preço do passeio.
- Um mesmo passeio não pode ter duas promoções ativas com períodos que se sobrepõem.

:::note[Validação no save]
Os modelos de promoção chamam `full_clean()` dentro de `save()`. Por isso as regras acima valem tanto no painel administrativo quanto em qualquer código que grave promoções.
:::

### Unicidade e exclusão

Favoritos e avaliações têm restrição de unicidade por par usuário e item: cada pessoa favorita ou avalia um lugar ou passeio **uma única vez**. Categorias usam `on_delete=PROTECT`, então uma categoria em uso não pode ser apagada; já lugares, favoritos e avaliações usam `CASCADE`.

:::danger[Cuidado com a exclusão de lugares]
Apagar um `Lugar` remove em cascata os seus passeios, fotos, favoritos e avaliações. Prefira desativar passeios (`ativo=False`) em vez de excluir.
:::

Os textos de `Passeio` alimentam a [recomendação por texto livre](../guia-do-usuario/recomendacao-por-texto.md).
