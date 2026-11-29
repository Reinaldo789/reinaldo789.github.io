export const utilitariosToyota = {
  'Toyota Hilux 3.0 - 2013': {
    usaArla32: false,
    sistemas: [
      { sistema: 'Motor (1KD-FTV 3.0)', especificacao: 'SAE 15W-40 (API CF-4) | SAE 10W-40 (API SM/CF) | SAE 5W-30 (API SN/CF) [1]', capacidade: '6,9 L (com filtro) / 6,6 L (sem filtro)', intervalo: 'Ver nota [2]' },
      { sistema: 'Câmbio Manual', especificacao: 'SAE 75W-90, 80W ou 80W-90 (API GL-4 ou GL-5)', capacidade: '2,2 L (4x4)', intervalo: '40.000 km' },
      { sistema: 'Caixa de Transferência (4x4)', especificacao: 'SAE 75W-90 (API GL-4 ou GL-5)', capacidade: '1,0 L', intervalo: '40.000 km' },
      { sistema: 'Diferencial Dianteiro / Traseiro', especificacao: 'Hipóide API GL-5: SAE 90 (acima de -18 °C) ou SAE 80W / 80W-90 (abaixo de -18 °C); com A.D.D.: SAE 75W-90 [3]', capacidade: 'Diant.: 1,45 L (sem A.D.D.) / 1,65 L (com A.D.D.) | Tras.: 2,45 L (sem LSD) / 3,35 L (com LSD)', intervalo: '40.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Toyota Super Long Life (50/50)', capacidade: '9,8 L (câmbio manual)', intervalo: '40.000 km' }
    ],
    notas: {
      1: "Conforme manual: o motor diesel usa 15W-40 mineral (API CF-4). Também são aprovados o 10W-40 semissintético (API SM/CF) e o 5W-30 semissintético (API SN/CF), de aplicação Flex/Diesel. O 10W-30 (API SL) é apenas para o motor flex.",
      2: "Intervalo de troca: 10.000 km em uso normal; Reduzir para 5.000 km ou 3 meses em uso severo, estradas de terra, poeira ou reboque pesado.",
      3: "Diferencial com LSD (deslizamento limitado) usa óleo hipóide específico para LSD, API GL-5. A.D.D. é o sistema de desconexão do eixo dianteiro (4x4).",
      4: "Sistema de alimentação (2012 a 2015) possui dois filtros: o elemento principal no copo (23390-0L041 / KX 268D) e o pré-filtro auxiliar blindado em linha (23300-30450 / Mahle KL 1061)."
    },
    filtros: {
      oleo: 'PSL127',
      ar: 'ARS7065',
      combustivel: 'PC949',
      preFiltroCombustivel: 'FCI778'
    }
  },

  'Toyota Hilux 2.8 (2016 a 2024)': {
    usaArla32: false,
    sistemas: [
      { sistema: 'Motor (1GD-FTV 2.8 16V)', especificacao: 'SAE 5W-30 (preferencial) | SAE 10W-30 | SAE 10W-40, API CF ou superior [1]', capacidade: '7,9 L (com filtro) / 7,4 L (sem filtro)', intervalo: '10.000 km ou 1 ano' },
      { sistema: 'Câmbio Manual', especificacao: 'Óleo Genuíno Toyota para Transmissão Manual, API GL-3 (GL-4), SAE 75W-90, 80W ou 80W-90', capacidade: '4x4: 2,5 L | 4x2: 2,7 L', intervalo: '80.000 km' },
      { sistema: 'Caixa de Transferência (4x4)', especificacao: 'Óleo Genuíno Toyota para Caixa de Transferência LF, SAE 75W', capacidade: '1,1 L', intervalo: 'Conforme plano de manutenção' },
      { sistema: 'Diferencial Dianteiro (4x4) / Traseiro', especificacao: 'Óleo Genuíno Toyota Diferencial LT, SAE 75W-85 API GL-5', capacidade: 'Diant.: 1,69 L | Tras.: 3,75 L (sem bloqueio) / 3,60 L (com bloqueio)', intervalo: '40.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Toyota Super Long Life Coolant (50/50)', capacidade: '8,6 L (câmbio manual)', intervalo: '80.000 km inicial / a cada 40.000 km' }
    ],
    notas: {
      1: "Conforme manual: o motor diesel 2,8L (1GD-FTV) aceita SAE 5W-30, 10W-30 ou 10W-40, classificação API CF ou superior. O 5W-30 é a melhor escolha para economia de combustível e partida em baixas temperaturas.",
      2: "Sistema de alimentação conta com dois filtros de diesel: filtro principal do motor (23390-0E020) e filtro pressurizado de combustível (23390-0E011).",
      3: "ATENÇÃO — Filtro pressurizado (23390-0E011): Oficialmente, a Toyota não o inclui como item de troca periódica no plano de manutenção (o gerenciamento do motor monitora o sistema, indicando substituição via diagnóstico ou falha de funcionamento). Na prática de manutenção preventiva, oficinas costumam recomendar a troca entre 40.000 e 50.000 km para prevenir saturação e trava da bomba de alta pressão e quebra da corrente de comando.",
      4: "Geração equipada com motor 2.8 16V que utiliza DPF e EGR, dispensando o uso de ARLA 32 nesta faixa de anos."
    },
    filtros: {
      oleo: 'PEL106',
      ar: 'ARL8480',
      combustivel: 'PSD980',
      preFiltroCombustivel: 'PC954'
    }
  },

  'Toyota Hilux 2.8 - Atualizada (Pós-2025 / Proconve L8)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (1GD-FTV 2.8 16V - 204 cv)', especificacao: 'SAE 5W-30 Sintético (ACEA C2 / C3 ou JASO DL-1) [1]', capacidade: '7,5 L (com filtro)', intervalo: '10.000 km ou 1 ano' },
      { sistema: 'Sistema SCR (ARLA 32)', especificacao: 'ARLA 32 / AdBlue® (Norma ISO 22241) [2]', capacidade: '17,0 L', intervalo: 'Autonomia média: ~600 km/L (reabastecer conforme aviso)' },
      { sistema: 'Câmbio Manual / Automático (6 marchas)', especificacao: 'Manual: SAE 75W-85 GL-4 | Auto: Toyota ATF WS', capacidade: 'Manual: 2,2 L | Auto: 9,5 L (Carga total)', intervalo: '80.000 km (inspeção a cada 40.000 km)' },
      { sistema: 'Diferencial Traseiro / Dianteiro', especificacao: 'SAE 75W-85 API GL-5', capacidade: 'Tras: 3,0 L | Diant: 1,6 L', intervalo: '40.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Toyota Super Long Life Coolant (50/50)', capacidade: '11,0 L', intervalo: '80.000 km inicial / a cada 40.000 km' }
    ],
    notas: {
      1: "Motor atualizado para o Proconve L8 (2025+), exigindo óleo de baixo teor de cinzas (Low SAPS - ACEA C2/C3 ou JASO DL-1) para proteção do filtro de partículas (DPF) e do catalisador SCR.",
      2: "Reservatório de ARLA 32 localizado sob o capô. Se o nível zerar ou for detectado fluido fora da norma ISO 22241, o sistema bloqueia uma nova partida do motor.",
      3: "Possui dois estágios de filtragem de combustível: filtro principal (23390-0L070) e filtro pressurizado (23390-0E011 / 23390-0E010).",
      4: "ATENÇÃO — Filtro pressurizado (23390-0E011): Oficialmente, a Toyota não o inclui como item de troca periódica no plano de manutenção (o gerenciamento do motor monitora o sistema, indicando substituição via diagnóstico ou falha de funcionamento). Na prática de manutenção preventiva, oficinas costumam recomendar a troca entre 40.000 e 50.000 km para prevenir saturação e trava da bomba de alta pressão e quebra da corrente de comando."
    },
    filtros: {
      oleo: { tecfil: '-', authomix: 'FOL0145', mann: 'W 7283', mahle: 'OC 988', wega: 'JFO-0211', fram: 'PH2870', vox: 'LB129' },
      ar: 'ARL2204',
      combustivel: 'PC953',
      preFiltroCombustivel: 'PC954'
    }
  }
};
