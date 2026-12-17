---
name: tq-calendario
description: Monta o calendário editorial mensal ou semanal da Taquetti Variedades (Instagram, Facebook, TikTok) com datas sazonais, quadros fixos e produtos do catálogo. Use para "calendário", "planejamento do mês", "pauta da semana".
---
# tq-calendario

## Ler (só isto)
- `marca/pilares-conteudo.md` (quadros e % do mix)
- calendário mais recente em `calendario/` (semana-tipo e horários)
- `dashboard/dados.js` → `periodos[0].analise.proximoMes`

## Passos
1. Datas comerciais do mês (Brasil) + sazonalidade do catálogo (verão→lazer; safra→agro; volta às aulas; Dia das Mães etc.).
2. Criar `calendario/AAAA-MM.md`: tabela dia · formato · quadro · tema · produto · CTA · horário.
3. Respeitar o mix (30/25/20/15/10) e no máximo 1 post de feed por turno (nunca em rajada).
4. Criar as demandas P1 das datas fixas via `tq-demanda`.
