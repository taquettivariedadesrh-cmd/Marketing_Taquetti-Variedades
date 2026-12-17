# Métricas — como alimentar a central

Não existe integração automática com a sua conta Meta (o Claude não faz login no seu Business Suite).
Fluxo mensal (≈10 min):

1. **Meta Business Suite > Insights > Visão geral** → período "Últimos 30 dias" → tire prints (ou anote os números).
2. **Insights > Conteúdo > Exportar dados** (CSV) → salve em `metricas/exports/AAAA-MM-instagram.csv`.
3. **Gerenciador de Anúncios > Relatórios > Exportar** → `metricas/exports/AAAA-MM-anuncios.csv`.
4. Peça ao Claude: **"/tq-metricas AAAA-MM"** (ou "analisa as métricas de janeiro") com os prints/CSVs.
   A skill atualiza `dashboard/dados.js` e gera `metricas/AAAA-MM-analise.md`.

Integração futura (opcional): token da **Meta Graph API** (Instagram Insights + Marketing API) para puxar dados sem prints.
