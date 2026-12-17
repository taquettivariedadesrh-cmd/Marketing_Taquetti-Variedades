/* Campanha "Qual é o seu verão?" — fonte oficial: briefing-campanhas-dez-2026.md (nomes, ordem, preço final, condição)
   Preços "de" e por item: Kits_Verao_Consolidado.xlsx (orçamentos de 14/12/2026). Preços À VISTA, até 3x sem juros.
   Validade: 16/12 a 24/12/2026. quantidade: preencher com o estoque real ([PENDENTE]). */
window.KITS = {
  campanha: "Qual é o seu verão?",
  apoio: "5 kits e um deles é a cara do seu verão",
  validade: "16/12 a 24/12/2026",
  parcelas: 3,
  contato: "(27) 3264-7500",
  ressalva: "Condição especial válida de 16/12 a 24/12/2026, limitada a [QUANTIDADE] unidades de cada kit. Valor à vista, que pode ser parcelado em até 3x sem juros no cartão de crédito. Fotos meramente ilustrativas. Cores sujeitas à disponibilidade.",
  kits: [
    { n: "01", nome: "Praia em família", chamada: "Todo mundo cabe debaixo do guarda-sol",
      itens: [
        { nome: "Cadeira de praia 4 posições", marca: "Mor", de: 129.00 },
        { nome: "Cadeira de praia alta", marca: "Mor", de: 89.00 },
        { nome: "Carrinho de praia com mesa", marca: "Botafogo", de: 340.00 },
        { nome: "Guarda-sol Bagum 2,00 m", marca: "Mor · cores sortidas", de: 220.00 },
        { nome: "Saca-areia com suporte", marca: "Mor", de: 22.00 } ],
      de: 800.00, por: 749.00 },
    { n: "02", nome: "Praia prática", chamada: "Leve o essencial e vá",
      itens: [
        { nome: "Guarda-sol articulado 2,00 m", marca: "Mor", de: 199.00 },
        { nome: "Cadeira de praia alta", marca: "Mor", de: 89.00 },
        { nome: "Caixa térmica 20 L", marca: "Termolar · várias cores", de: 109.90 } ],
      de: 397.90, por: 397.90 },
    { n: "03", nome: "Clube em casa", chamada: "Sua piscina, seu clube, seu quintal",
      itens: [
        { nome: "Piscina de armação 7.000 L", marca: "Mor", de: 1500.00 },
        { nome: "Lona leve 5 x 4 m", marca: "Rexon", de: 230.00 },
        { nome: "Filtro 3.600 L/h 127V", marca: "Mor", de: 536.00 } ],
      de: 2266.00, por: 1699.00 },
    { n: "04", nome: "Pé na areia", chamada: "Tudo para ficar o dia inteiro na praia",
      itens: [
        { nome: "Cadeira Summer Fashion azul", marca: "Mor", de: 369.00 },
        { nome: "Carrinho-mesa com avanço", marca: "Botafogo", de: 369.00 },
        { nome: "Caixa térmica 34 L azul", marca: "Mor", de: 149.90 },
        { nome: "Guarda-sol 2,40 m", marca: "Kala", de: 499.00 } ],
      de: 1386.90, por: 1049.91 },
    { n: "05", nome: "Churrasco de verão", chamada: "O verão tem cheiro de churrasco",
      itens: [
        { nome: "Churrasqueira elétrica inox 4 espetos 127V", marca: "Fibergrill", de: 1099.00 },
        { nome: "Kit churrasco bambu: tábua, garfo e faca", marca: "Mor", de: 150.00 },
        { nome: "Grelha dupla abaulada 68 x 19,5 cm", marca: "Gudim", de: 42.00 } ],
      de: 1291.00, por: 1239.00 }
  ]
};
