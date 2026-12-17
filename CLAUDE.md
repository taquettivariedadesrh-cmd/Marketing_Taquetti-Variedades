# Central de Marketing — Taquetti Variedades (segundo cérebro)

Gestão de redes sociais, posicionamento, publicidade e tráfego pago da Taquetti Variedades.
Loja: https://loja.taquettivariedades.com.br/ · Instagram @taquettivariedades · TikTok @taquettivariedades
Site/tema da loja fica em outro repositório (Site_Taquetti-Variedades).

## Regras para economizar tokens
1. **Use a skill certa e leia só os arquivos que ela lista.** Não varrer o repositório.
2. Dados do dashboard ficam **só** em `dashboard/dados.js`. Editar com substituições pontuais, nunca reescrever.
3. Não reler `marca/` inteira: cada skill aponta o arquivo necessário.
4. Respostas curtas; o detalhe vai para o arquivo.

| Pedido | Skill |
|---|---|
| Métricas / análise do mês / prints do Insights | `tq-metricas` |
| Post, legenda, roteiro, ideia de conteúdo | `tq-post` |
| Demanda nova, prioridades, revisão da semana | `tq-demanda` |
| Anúncios, impulsionamento, Meta Ads | `tq-trafego` |
| Concorrente / referência | `tq-concorrente` |
| Calendário editorial | `tq-calendario` |

## Mapa
| Pasta | Conteúdo |
|---|---|
| `marca/` | posicionamento, linguagem (tom de voz), pilares, identidade visual, logo |
| `estrategia/` | plano de crescimento 90 dias |
| `calendario/` | calendários editoriais por mês; `posts/` com os posts prontos |
| `trafego-pago/` | estratégia Meta Ads |
| `metricas/` | análises mensais + `exports/` (CSV do Meta) |
| `concorrentes/` | tabela de concorrentes e referências |
| `demandas/` | fluxo e prioridades (o quadro vive em `dados.js`) |
| `dashboard/` | `index.html` (abrir no navegador) + `dados.js` |

## Princípios da marca (resumo)
- "Tem na Taquetti": variedade, pronta entrega, atendimento consultivo.
- **Todo mundo é um possível comprador**: cada peça fala com o consumidor final **e** com empresas/indústria/CNPJ.
- Quatro tipos de mensagem: dicas, novidades, promoções, produto na loja.
- Nunca inventar preço, número ou métrica. Sem dado → pedir ou deixar `null`.
- O Claude não acessa o Meta Business Suite: métricas chegam por prints/CSV.
