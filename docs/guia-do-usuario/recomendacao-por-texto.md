---
sidebar_position: 3
title: Recomendação por texto livre
description: Como funciona a sugestão de passeios por processamento de linguagem natural no GTur.
---

# Recomendação por texto livre

Na página **Sugestão** (`/sugestao`), o cliente escreve em português o que procura, por exemplo:

> quero um lugar tranquilo para relaxar com a família

O sistema devolve até **3 passeios** da agência que mais combinam com a descrição.

## Como funciona

A recomendação usa **embeddings semânticos**. Cada passeio é transformado em um vetor numérico que representa o seu significado. O texto digitado também vira um vetor, e o sistema compara os dois pela **similaridade do cosseno**: quanto mais próximo de 1, mais parecido.

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API (POST /sugestoes/)
    participant M as Modelo MiniLM
    participant E as embeddings.json
    U->>F: descreve o que procura
    F->>A: busca em texto livre
    A->>M: gera o vetor do texto
    A->>E: lê os vetores dos passeios
    A->>A: calcula a similaridade do cosseno
    A-->>F: até 3 passeios com pontuação
    F-->>U: lista de sugestões
```

## Regras da recomendação

| Parâmetro | Valor padrão | Significado |
| --- | --- | --- |
| `top_k` | 3 | Quantidade máxima de passeios devolvidos. |
| `score_minimo` | 0,4 | Passeios com similaridade abaixo disso são descartados. |
| Modelo | `paraphrase-multilingual-MiniLM-L12-v2` | Modelo multilíngue, que entende português. |

Se nenhum passeio atingir a pontuação mínima, a API responde com uma mensagem e uma lista vazia.

## Código da recomendação

O núcleo fica em `turismo/services/sugestao_service.py`:

```python title="turismo/services/sugestao_service.py" {3,8}
def recomendar(busca: str, top_k: int = 3, score_minimo: float = 0.4):
    _carregar()
    vetor_busca = _model.encode(busca)

    resultados = []
    for i, dado in enumerate(_dados):
        a, b = vetor_busca, _embeddings_matrix[i]
        score = float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))
        resultados.append({"id": dado["id"], "nome": dado["nome"], "score": score})

    resultados.sort(key=lambda x: x["score"], reverse=True)
    return [r for r in resultados[:top_k] if r["score"] >= score_minimo]
```

## Atualizando as sugestões

Os vetores dos passeios ficam salvos no arquivo `embeddings.json`, gerado pelo script `gerar_embeddings.py` a partir do **nome** e da **descrição** de cada passeio.

```bash title="Regenerar os embeddings" {2}
cd gtur_backend
python gerar_embeddings.py
```

:::warning[Passeio novo não aparece nas sugestões sozinho]
O arquivo `embeddings.json` é lido uma vez e mantido em memória. Sempre que um passeio for criado ou tiver o texto alterado, execute o script de novo e reinicie o servidor.
:::

:::tip[Escreva descrições ricas]
Como a comparação usa o texto do passeio, descrições que mencionam o ambiente, o público e as atividades geram sugestões melhores. Veja o [modelo de dados](../arquitetura/modelo-de-dados.md) para os campos do passeio.
:::
