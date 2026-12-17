---
name: tq-metricas
description: Analisa métricas mensais do Instagram/Facebook/TikTok da Taquetti Variedades (prints ou CSV do Meta Business Suite) e atualiza o dashboard com o que funcionou, o que melhorar e o que fazer no próximo mês. Use quando a usuária enviar métricas, prints de Insights ou pedir "análise do mês".
---
# tq-metricas

## Ler (só isto)
1. `dashboard/dados.js` — bloco `periodos[0]` (formato de referência) e `metas`.
2. `marca/pilares-conteudo.md` — para classificar posts por pilar.
Não ler outros arquivos salvo necessidade.

## Passos
1. Extrair dos prints/CSV: visualizações, alcance, % seguidores/não seguidores, novos seguidores, deixaram de seguir, visitas ao perfil, interações, anúncios (gasto/views), posts (views, curtidas, comentários, compartilhamentos, salvamentos). Campo ausente → `null`, nunca inventar.
2. Inserir um NOVO objeto no **início** de `periodos` (id `AAAA-MM`), mantendo os anteriores.
3. Calcular: saldo = novos − perdidos; engajamento/post = (curt+coment+compart)/views; CPM = gasto/views×1000.
4. Escrever `analise` com 3–4 itens em cada lista (funcionou / melhorar / proximoMes), sempre citando números.
5. Atualizar `metas[].atual` e `atualizadoEm`.
6. Gerar `metricas/AAAA-MM-analise.md` no formato de `metricas/2026-12-analise.md` (tabela + 3 seções + dados faltantes).
7. Se houver ações novas, criar demandas (seguir `tq-demanda`).

## Saída ao usuário
5 linhas: saldo de seguidores, melhor post, maior problema, 3 ações. Sem repetir a análise inteira.
