export const caminhoesMercedes = {
  'Mercedes-Benz Accelo (815 / 915C / 1016 / 1316 - OM 924 LA | 2010+)': {
    sistemas: [
      { sistema: 'Motor (OM 924 LA - 4 cil.)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3)', capacidade: '15,0 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual / Automatizado (MB G 56-6 / G 60)', especificacao: 'SAE 80W / ATF (Norma MB 235.1)', capacidade: '5,0 L a 6,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial', especificacao: 'SAE 85W-90 API GL-5 (MB 235.0)', capacidade: '3,2 L a 5,0 L', intervalo: '60.000 km' },
      { sistema: 'Direção Hidráulica', especificacao: 'Fluido MB 236.3', capacidade: '2,5 L', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo MB 325.0 / 326.0 (50/50)', capacidade: '20,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 30.000 km (MB 228.3) ou 45.000 km (MB 228.5). Urbano/Severo: 10.000 km a 15.000 km ou 300 horas. Máximo: 12 meses."
    },
    filtros: {
      oleo: 'PEL2002 (Refil - Euro 5/6) / PEL310 (2010-2011)',
      ar: 'ARS9845',
      combustivel: 'PEC3022 (2010-2011) / PEC9915 (Euro 5+)',
      sedimentador: 'PSD980 / PSD960/1'
    }
  },

  'Mercedes-Benz Atego (1419 / 1719 / 1725 / 1726 4x4 / 2426 / 2430 | 2010+)': {
    sistemas: [
      { sistema: 'Motor (4 cil. OM 924 LA - 1419 / 1719)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3)', capacidade: '16,0 L a 18,0 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Motor (6 cil. OM 926 LA - 1725 / 1726 4x4 / 2426 / 2430)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3)', capacidade: '28,0 L a 29,5 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual / Powershift', especificacao: 'SAE 40 / 80W / 75W-85 (Norma MB 235.12 / 235.1)', capacidade: '9,0 L a 11,0 L', intervalo: '60.000 km' },
      { sistema: 'Caixa de Transferência (Modelos 4x4)', especificacao: 'SAE 80W / 85W-90 (MB 235.1 / 235.0)', capacidade: '3,5 L a 4,5 L', intervalo: '40.000 km' },
      { sistema: 'Diferencial (Dianteiro 4x4 e Traseiro)', especificacao: 'SAE 85W-90 API GL-5 (MB 235.0)', capacidade: '10,0 L a 18,0 L (traseiro) / 5,5 L (diant.)', intervalo: '40.000 km - 60.000 km' },
      { sistema: 'Direção Hidráulica', especificacao: 'Fluido MB 236.3', capacidade: '3,5 L', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo MB 325.0 / 326.0 (50/50)', capacidade: '25,0 L a 36,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 30.000 km (MB 228.3) ou 45.000 km (sintético MB 228.5). Misto/Urbano: 20.000 km. Severo/Tático (terra/obra): 10.000 km ou 300 horas. Máximo: 12 meses."
    },
    filtros: {
      oleo: 'PEL2002 (6 cil.) / PEL310 (4 cil.)',
      ar: 'ARS9841 (Primário) + ASR841 (Secundário)',
      combustivel: 'PEC3022 (2010-2011) / PEC9915 (Euro 5+)',
      sedimentador: 'PSD980 / PSD960/1'
    }
  },

  'Mercedes-Benz Axor Leve/Médio (1933 / 2533 / 2831 / 3131 - OM 926 LA | 2010+)': {
    sistemas: [
      { sistema: 'Motor (OM 926 LA - 6 cil. 7.2L)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3)', capacidade: '29,0 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio (MB G 131-9 / G 211-16)', especificacao: 'SAE 80W / 75W-85 (Norma MB 235.1 / 235.4)', capacidade: '11,0 L a 13,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (6x4 com/sem redução)', especificacao: 'SAE 85W-90 / 85W-140 API GL-5 (MB 235.0 / 235.8)', capacidade: '14,0 L a 22,0 L', intervalo: '40.000 km' },
      { sistema: 'Direção Hidráulica', especificacao: 'Fluido MB 236.3', capacidade: '4,0 L', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo MB 325.0 / 326.0 (50/50)', capacidade: '36,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Fora de estrada/Obra (2831/3131): 15.000 km ou 300 horas. Rodoviário (1933/2533): 30.000 km (MB 228.3) ou 45.000 km (MB 228.5). Máximo: 12 meses."
    },
    filtros: {
      oleo: 'PEL2002',
      ar: 'ARS9841 (1933/2533) / ARS9840 (2831/3131) + ASR941',
      combustivel: 'PEC3022 (2010-2011) / PEC9915 (Euro 5+)',
      sedimentador: 'PSD920/1 / PSD960/1'
    }
  },

  'Mercedes-Benz Axor Pesado (2036 / 2041 / 2044 / 2536 / 2544 / 2644 / 3344 / 4144 - OM 457 LA | 2010+)': {
    sistemas: [
      { sistema: 'Motor (OM 457 LA - 6 cil. 12L)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3)', capacidade: '35,0 L a 39,0 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio (MB Powershift G 280 / G 240-16)', especificacao: 'SAE 80W / 75W-85 (Norma MB 235.1 / 235.4)', capacidade: '13,0 L a 16,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (com/sem redução nos cubos)', especificacao: 'SAE 85W-90 / 85W-140 API GL-5 (MB 235.0 / 235.8)', capacidade: '15,0 L a 24,0 L', intervalo: '40.000 km' },
      { sistema: 'Direção Hidráulica', especificacao: 'Fluido MB 236.3', capacidade: '4,0 L', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo MB 325.0 / 326.0 (50/50)', capacidade: '42,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Fora de estrada extremo (3344/4144): 15.000 km ou 300 horas. Misto: 25.000 km. Rodoviário: 30.000 km (MB 228.3) ou até 45.000 km (sintético MB 228.5). Máximo: 12 meses."
    },
    filtros: {
      oleo: 'PEL2004',
      ar: 'ARS9840 (Primário) + ASR941 (Secundário)',
      combustivel: 'PEC3021',
      sedimentador: 'PSD920/1'
    }
  },

  'Mercedes-Benz Actros / Arocs (2646 / 2651 / 3351 / 4151 - OM 460 LA / OM 501 LA | 2012+)': {
    sistemas: [
      { sistema: 'Motor (OM 460 LA 13L / OM 501 V6)', especificacao: 'SAE 10W-40 / 15W-40 (Norma MB 228.5 / 228.51)', capacidade: '36,0 L a 39,0 L (com filtro)', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Automatizado (MB Powershift 3)', especificacao: 'SAE 75W-85 / 80W (Norma MB 235.4 / 235.1)', capacidade: '13,0 L a 15,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (com redução nos cubos)', especificacao: 'SAE 85W-90 / 85W-140 API GL-5 (MB 235.8 / 235.0)', capacidade: '18,0 L a 26,0 L', intervalo: '40.000 km' },
      { sistema: 'Direção Hidráulica', especificacao: 'Fluido MB 236.3 / 345.0', capacidade: '4,5 L', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo MB 325.0 / 326.0 (50/50)', capacidade: '42,0 L a 45,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário pesado (Actros): 30.000 km a 45.000 km. Severo/Obra (Arocs): 15.000 km ou 300 horas. Atenção: modelos Euro 6 (2023+) exigem óleo baixo teor de cinzas (MB 228.51)."
    },
    filtros: {
      oleo: 'PEL2004 (OM 460) / PEL2003 (OM 501 V6)',
      ar: 'ARS9840 / ARS9842 (conforme tomada de ar)',
      combustivel: 'PEC3021 (OM 460) / PEC3020 (OM 501)',
      sedimentador: 'PSD920/1'
    }
  },

  'Mercedes-Benz Unimog (U4000 / U5000 - OM 924 LA | 2010+)': {
    sistemas: [
      { sistema: 'Motor (OM 924 LA - 4 cil. Eletrônico)', especificacao: 'SAE 15W-40 / 10W-40 (Norma MB 228.5 / 228.3)', capacidade: '16,0 L (com filtro)', intervalo: '10.000 km ou 250 horas' },
      { sistema: 'Câmbio + Caixa de Transferência (UG 100)', especificacao: 'SAE 75W-85 / 80W (Norma MB 235.4 / 235.1)', capacidade: '14,0 L', intervalo: '40.000 km / 1.000 h' },
      { sistema: 'Eixos Portais + Redutores das Rodas', especificacao: 'SAE 85W-90 API GL-5 (MB 235.0)', capacidade: '2,5 L (cada eixo) + 0,6 L (cada redutor)', intervalo: '30.000 km / 800 h' },
      { sistema: 'Sistema Hidráulico / Direção', especificacao: 'Fluido Hidráulico MB 345.0 / 236.3', capacidade: '4,5 L a 12,0 L (conforme implemento)', intervalo: '2 anos' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo MB 325.0 / 326.0 (50/50)', capacidade: '22,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Unidades modernas (Guerra Eletrônica, Comunicações e Artilharia). Verificar nível dos 4 redutores de cubo após travessias alagadas."
    },
    filtros: {
      oleo: 'PEL310 / PEL2002 (conforme ano do motor OM 924)',
      ar: 'ARS9841',
      combustivel: 'PEC3022 / PEC9915',
      sedimentador: 'PSD980'
    }
  }
};