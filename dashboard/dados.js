/* =========================================================
   Central de Marketing Taquetti — FONTE ÚNICA DE DADOS do dashboard
   As skills (tq-metricas, tq-demanda, tq-calendario) editam SÓ este arquivo.
   Formato: objeto JS puro. Números sem ponto de milhar. Datas AAAA-MM-DD.
   ========================================================= */
window.TQ = {
  atualizadoEm: "2026-12-17",

  /* ---------- MÉTRICAS (um bloco por período, o mais recente primeiro) ---------- */
  periodos: [
    {
      id: "2026-12",
      rotulo: "17 nov – 16 dez 2026",
      fonte: "Meta Business Suite > Insights > Visão geral (prints de 16/12/2026)",
      instagram: {
        visualizacoes: 148920, visualizacoesVar: 193.9,
        alcance: 18959, alcanceVar: 651.4,             // "Visualizadores"
        pctViewsSeguidores: 62.9, pctViewsNaoSeguidores: 37.1,
        novosSeguidores: 264, novosSeguidoresVar: 68.2,
        deixaramDeSeguir: 122, deixaramDeSeguirVar: -3.9,
        visitasPerfil: 1900, visitasPerfilVar: 177.5,
        interacoes: 4000, interacoesVar: 707.2,
        pctInteracoesNaoSeguidores: 58, pctInteracoesSeguidores: 42,
        seguidoresTotal: null // preencher com o número do perfil
      },
      facebook: { visualizacoes: 262 },
      tiktok: { seguidores: 605, curtidasTotal: 1106, videos: 91, seguindo: 181, coletadoEm: "2026-12-17" }, // perfil público; ≈12 curtidas por vídeo
      anuncios: { visualizacoes: 5122, investimento: 33.75 },
      posts: [
        { data: "2026-12-16 18:41", titulo: "Reels — sobremesa de Natal", tipo: "reels", pilar: "Dicas & Receitas", views: 257, curtidas: 0, comentarios: 0, compart: 0 },
        { data: "2026-12-16 12:13", titulo: "Reels — utensílio de cozinha (pão de queijo)", tipo: "reels", pilar: "Produto em uso", views: 397, curtidas: 3, comentarios: 0, compart: 1 },
        { data: "2026-12-16 12:12", titulo: "Carrossel — guarda-sol alumínio 2,0 m (4x R$ 55)", tipo: "carrossel", pilar: "Oferta", views: 408, curtidas: 1, comentarios: 0, compart: 1 },
        { data: "2026-12-16 12:12", titulo: "Carrossel — guarda-sol listrado azul", tipo: "carrossel", pilar: "Oferta", views: 400, curtidas: 0, comentarios: 0, compart: 0 },
        { data: "2026-12-16 12:11", titulo: "Reels — cadeiras plásticas / panelas", tipo: "reels", pilar: "Chegou na loja", views: 405, curtidas: 1, comentarios: 0, compart: 0 }
      ],
      analise: {
        funcionou: [
          "Alcance explodiu (+651%): o algoritmo está entregando para fora da base — 58% das interações vêm de não seguidores.",
          "Visitas ao perfil +177% e novos seguidores +68%: o conteúdo atual atrai curiosos da região.",
          "Anúncio de teste: 5.122 visualizações com R$ 33,75 (CPM ≈ R$ 6,59) — mídia barata, vale escalar."
        ],
        melhorar: [
          "Engajamento por post muito baixo (≈0,3% de curtidas/views): falta chamada para ação e gancho nos 3 primeiros segundos.",
          "4 posts publicados no mesmo minuto (16/12 12:11–12:13): eles competem entre si. Espaçar ao longo do dia/semana.",
          "Saldo de seguidores só +142 para 149 mil visualizações: perfil não converte visita em seguidor (bio, destaques e fixados).",
          "Views de seguidores caíram 20,6%: a base atual não está sendo nutrida com conteúdo recorrente."
        ],
        proximoMes: [
          "Rotina fixa: 1 Reels/dia útil + 3 carrosséis/semana + Stories diários, com quadros reconhecíveis (ver calendario/).",
          "Toda peça com CTA: 'Chama no WhatsApp', 'Salva pra lembrar', 'Marca quem precisa'.",
          "Reorganizar bio + 5 destaques (Ofertas, Indústria/CNPJ, Lazer, Casa & Cozinha, Como chegar).",
          "Tráfego pago: R$ 20/dia em 3 conjuntos (ver trafego-pago/estrategia-meta-ads.md)."
        ]
      }
    }
  ],

  /* ---------- DEMANDAS (fluxo: backlog → afazer → produzindo → revisao → publicado) ----------
     prioridade: P1 (urgente+impacto) P2 (impacto) P3 (rotina) P4 (ideia) */
  demandas: [
    { id: 1, titulo: "Reorganizar bio + link + 5 destaques fixos", area: "Perfil", prioridade: "P1", status: "afazer", prazo: "2026-12-19", resp: "" },
    { id: 2, titulo: "Campanha Meta Ads 'Verão na Taquetti' (guarda-sol, cadeiras, caixas térmicas, piscinas)", area: "Tráfego", prioridade: "P1", status: "afazer", prazo: "2026-12-20", resp: "" },
    { id: 3, titulo: "Reels 'Achados da semana' — gravar 4 de uma vez", area: "Conteúdo", prioridade: "P1", status: "produzindo", prazo: "2026-12-18", resp: "" },
    { id: 4, titulo: "Posts de Natal/Ano-novo: presentes até R$ 50 / R$ 100", area: "Conteúdo", prioridade: "P1", status: "afazer", prazo: "2026-12-21", resp: "" },
    { id: 5, titulo: "Criar quadro 'Taquetti pra Empresa' (indústria/CNPJ/compra em volume)", area: "Posicionamento", prioridade: "P2", status: "backlog", prazo: "2027-01-05", resp: "" },
    { id: 6, titulo: "Mapear 5 concorrentes e preencher concorrentes/README.md", area: "Estratégia", prioridade: "P2", status: "backlog", prazo: "2027-01-08", resp: "" },
    { id: 7, titulo: "TikTok: repostar Reels 3x/semana (hoje 605 seguidores, 91 vídeos, ≈12 curtidas/vídeo)", area: "TikTok", prioridade: "P2", status: "backlog", prazo: "2027-01-10", resp: "" },
    { id: 8, titulo: "Exportar CSV de conteúdo do Meta Business (dez) para metricas/exports/", area: "Métricas", prioridade: "P2", status: "afazer", prazo: "2026-12-22", resp: "" },
    { id: 9, titulo: "Volta às aulas / organização (jan) — pauta e produtos", area: "Conteúdo", prioridade: "P3", status: "backlog", prazo: "2027-01-15", resp: "" },
    { id: 11, titulo: "Publicar 6 posts de verão (calendario/posts/2026-12-verao.md) — confirmar parcelas e validade", area: "Conteúdo", prioridade: "P1", status: "revisao", prazo: "2026-12-18", resp: "" },
    { id: 12, titulo: "Kits Verão (Natal): corrigir preços 'De' no Canva e publicar até 24/12", area: "Campanha", prioridade: "P1", status: "produzindo", prazo: "2026-12-18", resp: "" },
    { id: 14, titulo: "Meta Ads Kits Verão: 4 conjuntos (Praia, Casa, CNPJ, Remarketing), R$ 25/dia, 18 a 24/12. Ver trafego-pago/campanha-kits-verao-2026-12.md", area: "Tráfego", prioridade: "P1", status: "produzindo", prazo: "2026-12-18", resp: "" },
    { id: 13, titulo: "Analisar 7 referências de conteúdo (Lojas Móveis Linhares, Leroy Merlin, Dalla, Espedito do Beco, Redecon, Soldamaq, Loja do Mecânico): aguardando prints", area: "Concorrentes", prioridade: "P3", status: "backlog", prazo: "2027-01-08", resp: "" },
    { id: 10, titulo: "Público personalizado: engajou com IG 90 dias + lista de clientes", area: "Tráfego", prioridade: "P3", status: "backlog", prazo: "2027-01-05", resp: "" }
  ],

  /* ---------- METAS do trimestre (atual = último período medido) ---------- */
  metas: [
    { nome: "Saldo de seguidores/mês", alvo: 600, atual: 142 },
    { nome: "Taxa de engajamento por post (%)", alvo: 3, atual: 0.3 },
    { nome: "Visitas ao perfil/mês", alvo: 4000, atual: 1900 },
    { nome: "Seguidores no TikTok", alvo: 1500, atual: 605 },
    { nome: "Conversas no WhatsApp via anúncio/mês", alvo: 150, atual: 0 }
  ]
};
