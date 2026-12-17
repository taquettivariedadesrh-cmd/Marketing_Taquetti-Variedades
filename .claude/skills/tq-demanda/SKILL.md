---
name: tq-demanda
description: Gerencia o quadro de demandas de marketing da Taquetti (criar, priorizar P1–P4, mover de etapa, revisão semanal). Use para "nova demanda", "o que é prioridade", "atualiza o quadro", "revisão da semana".
---
# tq-demanda

## Ler (só isto)
- `dashboard/dados.js` → array `demandas`
- `demandas/fluxo.md` só se houver dúvida sobre prioridade.

## Operações
- **criar**: próximo `id`, `titulo` com verbo, `area` (Perfil, Conteúdo, Tráfego, Posicionamento, Estratégia, TikTok, Métricas), `prioridade`, `status` (padrão `backlog`), `prazo` AAAA-MM-DD, `resp`.
- **mover**: alterar só `status`. Publicado há mais de 30 dias → remover e registrar 1 linha em `demandas/historico.md`.
- **revisar** (semanal): listar atrasadas, sugerir no máx. 5 itens em `afazer` (P1 primeiro), apontar gargalos.
- Prioridade: P1 = data/destrava crescimento; P2 = alto impacto sem data; P3 = rotina; P4 = ideia.

Editar com substituição pontual (Edit), nunca reescrever o arquivo todo. Responder em tabela curta.
