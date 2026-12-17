---
name: tq-trafego
description: Planeja, revisa e otimiza campanhas de Meta Ads (Instagram e Facebook) da Taquetti Variedades — estrutura, públicos, orçamento, criativos e leitura de resultados. Use para "anúncio", "impulsionar", "tráfego pago", "campanha", "resultado dos anúncios".
---
# tq-trafego

## Ler (só isto)
- `trafego-pago/estrategia-meta-ads.md` (estrutura, KPIs e limites)
- `dashboard/dados.js` → `periodos[0].anuncios`

## Planejar campanha
Entregar tabela: campanha · objetivo Meta · público (raio, idade, interesses) · orçamento/dia · 3 criativos (gancho + texto + CTA) · duração · KPI-alvo.
Sempre propor uma versão consumidor final e, se couber, uma versão empresa/CNPJ.

## Ler resultados (CSV/prints do Gerenciador)
Comparar com a tabela de KPIs (CPM, CTR, custo por conversa, frequência) → decisão por conjunto: **manter / escalar +20% / trocar criativo / pausar**.
Atualizar `anuncios` no `dados.js` (investimento, visualizações e, se houver, `conversas`, `cliques`).

Nunca afirmar que publicou ou alterou campanhas: o Claude não tem acesso ao Gerenciador; entregar o passo a passo para a usuária executar.
