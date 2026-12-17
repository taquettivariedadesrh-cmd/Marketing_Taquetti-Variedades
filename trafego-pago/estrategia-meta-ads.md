# Estratégia de tráfego pago — Instagram + Facebook (Meta Ads)

## Ponto de partida
- Teste atual: **R$ 33,75 → 5.122 visualizações (CPM ≈ R$ 6,59)**. Mídia barata na região: dá para escalar com pouco.
- Objetivo de negócio: **conversas no WhatsApp e visitas à loja/site**, não só curtidas.
- Parar de usar "Impulsionar" solto no post; criar campanhas no **Gerenciador de Anúncios** (mais controle e públicos).

## Estrutura recomendada (R$ 20/dia ≈ R$ 600/mês)
| Campanha | Objetivo Meta | Público | Orçamento | Criativo |
|---|---|---|---|---|
| 1. Verão na Taquetti | Engajamento → **Mensagens (WhatsApp)** | Raio 15–25 km de Linhares-ES, 18–65+, Advantage+ | R$ 10/dia | Reels de guarda-sol, piscina, cadeiras, caixa térmica com preço+parcela |
| 2. Taquetti pra Empresa | Mensagens (WhatsApp) | Raio 30–50 km; interesses: restaurantes, construção, agricultura, pequenas empresas; cargos donos/gestores | R$ 6/dia | Carrossel "atendemos CNPJ" + cozinha industrial / obra / agro |
| 3. Remarketing | Tráfego → site (loja.taquettivariedades.com.br) ou Mensagens | Engajou com IG/FB 60 dias + visitou o site 30 dias (Pixel Nuvemshop) | R$ 4/dia | Ofertas da semana, "ainda pensando?" |
| (sempre) Crescimento | Reconhecimento → **Visitas ao perfil** | Raio 15 km, público amplo | R$ 5/dia (fase 3) | Melhor Reels orgânico da semana |

## Regras de operação
1. **3 criativos por conjunto**; após 7 dias, pausar o pior (maior custo por conversa).
2. Mesmo anúncio sempre com **preço + parcela + CTA "Chama no WhatsApp"**.
3. Instalar/verificar o **Pixel da Meta na Nuvemshop** (Configurações > Integrações) + API de Conversões.
4. Criar públicos: lista de clientes (WhatsApp/CNPJ), engajamento IG 90 dias, semelhante 1% dos clientes.
5. Semanalmente registrar em `dashboard/dados.js > periodos[0].anuncios` (skill `tq-trafego`).

## KPIs e limites
| KPI | Bom | Atenção |
|---|---|---|
| CPM | < R$ 10 | > R$ 20 |
| CTR (link) | > 1% | < 0,6% |
| Custo por conversa iniciada | < R$ 3 | > R$ 8 |
| Frequência (7 dias) | < 2,5 | > 3,5 → trocar criativo |

## Cronograma
- **Até 20/12:** Pixel checado + Campanha 1 no ar.
- **Jan:** Campanha 2 e 3; leitura semanal.
- **Fev:** escalar +20% no conjunto vencedor a cada 3 dias.
