export const vansMercedes = {
  'Mercedes-Benz Sprinter (311 / 313 / 413 CDI - OM 611 LA Euro 3 | 2010-2012)': {
    usaArla32: false,
    sistemas: [
      { sistema: 'Motor (OM 611 LA 2.2 CDI 16V - 109 cv / 129 cv)', especificacao: 'SAE 15W-40 ou 10W-40 Semissintético (Norma MB 228.3 / API CI-4)', capacidade: '9,0 L (com filtro)', intervalo: '10.000 km' },
      { sistema: 'Câmbio Manual (MB G-32 / 5 marchas)', especificacao: 'MB ATF / SAE 75W-80 Sintético (Norma MB 235.10)', capacidade: '1,8 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial Traseiro', especificacao: 'SAE 85W-140 API GL-5 (MB 235.0)', capacidade: '1,5 L', intervalo: '50.000 km' },
      { sistema: 'Direção Hidráulica', especificacao: 'Fluido MB 236.3', capacidade: '1,0 L', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Líquido de Arrefecimento MB 325.0 (50/50)', capacidade: '10,5 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Versão final da geração clássica anterior à norma Euro V (motor OM 611 LA no mercado brasileiro). Não utiliza sistema Arla 32. Atenção ao torque correto do bujão do cárter em alumínio."
    },
    filtros: {
      oleo: 'PEL311',
      ar: 'ARL5310',
      combustivel: 'PSC881 (s/ furo sensor) / PSC882 (c/ furo sensor)'
    }
  },

  'Mercedes-Benz Sprinter (311 / 313 / 415 / 515 CDI - OM 651 Euro 5 | 2012-2022)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (OM 651 LA 2.2 CDI Bi-Turbo - 114 cv / 146 cv)', especificacao: 'SAE 5W-30 ou 5W-40 Sintético (Norma MB 229.51 / 229.52 - Low SAPS)', capacidade: '11,5 L (com filtro)', intervalo: '20.000 km' },
      { sistema: 'Câmbio Manual (ECO Gear 360 - 6 marchas)', especificacao: 'Óleo Sintético Específico MB (Norma MB 235.10)', capacidade: '1,8 L a 2,2 L', intervalo: '80.000 km' },
      { sistema: 'Diferencial Traseiro', especificacao: 'SAE 85W-140 API GL-5 (MB 235.0)', capacidade: '1,5 L a 1,8 L', intervalo: '60.000 km' },
      { sistema: 'Direção Hidráulica', especificacao: 'Fluido MB 236.3', capacidade: '1,0 L', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Líquido de Arrefecimento MB 325.0 / 325.5 (50/50)', capacidade: '11,0 L a 13,0 L', intervalo: '60.000 km ou 3 anos' }
    ],
    notas: {
      1: "Exige uso contínuo de ARLA 32 no sistema SCR e óleos de motor com tecnologia Low SAPS (MB 229.51/229.52) para evitar a saturação prévia do filtro de partículas (DPF)."
    },
    filtros: {
      oleo: 'PEL676',
      ar: 'ARL3751',
      combustivel: 'PSC884'
    }
  },

  'Mercedes-Benz Sprinter (315 / 417 / 517 CDI - OM 654 Euro 6 | 2022+)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (OM 654 2.0 Turbo Diesel - 150 cv / 170 cv)', especificacao: 'SAE 0W-20 ou 5W-30 Sintético (Norma MB 229.71 / 229.52 - Low SAPS)', capacidade: '10,5 L (com filtro)', intervalo: '20.000 km ou 1 ano' },
      { sistema: 'Câmbio Manual (6 marchas)', especificacao: 'Óleo Sintético MB homologado (MB 235.10)', capacidade: '2,0 L', intervalo: '80.000 km' },
      { sistema: 'Diferencial Traseiro', especificacao: 'SAE 85W-140 API GL-5 (MB 235.0)', capacidade: '1,5 L', intervalo: '60.000 km' },
      { sistema: 'Direção Hidráulica / Elétrica', especificacao: 'Direção Eletromecânica (não utiliza fluido hidráulico)', capacidade: 'N/A', intervalo: 'Isento de troca' },
      { sistema: 'Arrefecimento', especificacao: 'Líquido MB 325.6 (50/50)', capacidade: '11,0 L', intervalo: '60.000 km ou 3 anos' }
    ],
    notas: {
      1: "Motorização de alta eficiência com bloco em alumínio e direção elétrica. Obrigatoriedade absoluta de fluidos com homologação MB atualizada para preservação do DPF e SCR."
    },
    filtros: {
      oleo: 'PEL654',
      ar: 'ARL3751 (verificar caixa de ar conforme ano/chassi)',
      combustivel: 'OEM A6540920200 (Refil c/ separador de água)'
    }
  },

  'Mercedes-Benz Micro-ônibus LO-915 / LO-916 (Mascarello GranMicro S3 - OM 924 LA | 2010+)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (OM 924 LA - 4 cil. 4.8L)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3 / 228.51)', capacidade: '15,0 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual (MB G 56-6 / Eaton FSO-4505)', especificacao: 'SAE 80W / ATF (Norma MB 235.1 / 235.10)', capacidade: '5,0 L a 6,5 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (Meritor / Dana)', especificacao: 'SAE 85W-90 API GL-5 (MB 235.0)', capacidade: '3,5 L a 5,0 L', intervalo: '60.000 km' },
      { sistema: 'Direção Hidráulica', especificacao: 'Fluido MB 236.3', capacidade: '2,5 L', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo MB 325.0 / 326.0 (50/50)', capacidade: '20,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário/Fretamento: 30.000 km (MB 228.3) ou 45.000 km (sintético MB 228.5). Urbano/Severo: 15.000 km ou 300 horas. Máximo: 12 meses. Obs.: LO-915 (2010-2011) é Euro 3 e não usa Arla 32."
    },
    filtros: {
      oleo: 'PEL2002 (Refil - Euro 5/6) / PEL310 (LO-915 2010-2011)',
      ar: 'ARS9845',
      combustivel: 'PEC3022 (Euro 3) / PEC9915 (Euro 5+)',
      sedimentador: 'PSD980 / PSD960/1'
    }
  },

  'Mercedes-Benz Ônibus Motor Dianteiro OF-1519 / OF-1721 / OF-1724 (OM 924 / OM 926 LA | 2010+)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (4 cil. OM 924 LA - OF-1519 / OF-1721)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3 / 228.51)', capacidade: '16,0 L a 18,0 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Motor (6 cil. OM 926 LA - OF-1724)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3 / 228.51)', capacidade: '28,0 L a 29,5 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual (MB G 60-6 / G 85-6)', especificacao: 'SAE 80W / SAE 40 (Norma MB 235.1 / 235.12)', capacidade: '9,0 L a 10,5 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial', especificacao: 'SAE 85W-90 API GL-5 (MB 235.0)', capacidade: '10,0 L a 14,0 L', intervalo: '60.000 km' },
      { sistema: 'Direção Hidráulica', especificacao: 'Fluido MB 236.3', capacidade: '3,5 L', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo MB 325.0 / 326.0 (50/50)', capacidade: '26,0 L a 34,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário/Transporte de Tropa: 30.000 km (MB 228.3) ou 45.000 km (MB 228.5). Urbano/Severo: 15.000 km ou 300 horas. Máximo: 12 meses. Realizar sangria do sistema de combustível após troca dos filtros."
    },
    filtros: {
      oleo: 'PEL2002 (6 cil. e 4 cil. Euro 5+) / PEL310 (4 cil. 2010-2011)',
      ar: 'ARS9841 (Primário) + ASR841 (Secundário)',
      combustivel: 'PEC3022 (2010-2011) / PEC9915 (Euro 5+)',
      sedimentador: 'PSD980 / PSD960/1'
    }
  },

  'Mercedes-Benz Ônibus Rodoviário O-500M / O-500R / O-500RS (OM 926 LA / OM 457 LA | 2010+)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (OM 926 LA 7.2L - O-500M / O-500R)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3)', capacidade: '29,0 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Motor (OM 457 LA 12L - O-500RS / O-500RSD)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3)', capacidade: '35,0 L a 38,0 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual / Automatizado (ZF 6S / 12AS / Powershift)', especificacao: 'SAE 80W / 75W-85 (Norma MB 235.1 / 235.4)', capacidade: '11,0 L a 13,5 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial', especificacao: 'SAE 85W-90 API GL-5 (MB 235.0 / 235.8)', capacidade: '14,0 L a 18,0 L', intervalo: '60.000 km' },
      { sistema: 'Direção Hidráulica', especificacao: 'Fluido MB 236.3', capacidade: '4,5 L a 5,5 L (motor traseiro)', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo MB 325.0 / 326.0 (50/50)', capacidade: '38,0 L a 48,0 L (tubulação longa)', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 30.000 km (MB 228.3) ou até 45.000 km (sintético MB 228.5). Máximo: 12 meses. Atenção ao volume extra de fluido de direção e arrefecimento devido ao motor traseiro."
    },
    filtros: {
      oleo: 'PEL2002 (OM 926) / PEL2004 (OM 457)',
      ar: 'ARS9841 (O-500M/R) / ARS9840 (O-500RS)',
      combustivel: 'PEC9915 (OM 926) / PEC3021 (OM 457)',
      sedimentador: 'PSD960/1 (OM 926) / PSD920/1 (OM 457)'
    }
  }
};