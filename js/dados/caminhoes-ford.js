export const caminhoesFord = {
  'Ford Cargo 816 (Leve - Euro 5)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (Cummins ISF 3.8 - SCR)', especificacao: 'SAE 15W-40 API CJ-4 / CK-4 (Low SAPS)', capacidade: '11,0 L', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual (Eaton FSO-4505)', especificacao: 'SAE 75W-90 API GL-4', capacidade: '3,8 L', intervalo: '40.000 km' },
      { sistema: 'Diferencial (Eixo traseiro simples)', especificacao: 'SAE 85W-140 API GL-5', capacidade: '4,5 L (confirmar na plaqueta do eixo)', intervalo: '60.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo Orgânico Long Life (50/50)', capacidade: '18,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 20.000 km. Urbano severo (entregas): 10.000 km ou 250 horas. Máximo: 12 meses. Sistema Euro 5 com pós-tratamento SCR (exige Arla 32). Óleo do motor com filtro: 11,0 L. Diferencial traseiro simples: referência em torno de 4,5 L (conferir na plaqueta do eixo e completar até a borda do bujão)."
    },
    filtros: {
      oleo: 'PSL283',
      ar: 'ARS9839',
      arSecundario: 'ASR839',
      combustivel: 'PSC75',
      sedimentador: {
        familia_PSD960: { tecfil: 'PSD960/1', authomix: 'FCO0960', mann: 'WK 1060/4', mahle: 'KC 507D', wega: 'FCD-2214', fram: 'PS10756', vox: 'FBS960/1' }
      }
    }
  },

  'Ford Cargo 1119 (Médio - Euro 5)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (Cummins ISB 4.5 - SCR)', especificacao: 'SAE 15W-40 API CJ-4 / CK-4 (Low SAPS)', capacidade: '13,0 L', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual (Eaton FSO-4405)', especificacao: 'SAE 75W-90 API GL-4', capacidade: '3,8 L', intervalo: '40.000 km' },
      { sistema: 'Diferencial (Eixo traseiro simples)', especificacao: 'SAE 85W-140 API GL-5', capacidade: '4,5 L (confirmar na plaqueta do eixo)', intervalo: '60.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo Orgânico Long Life (50/50)', capacidade: '18,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 20.000 km. Urbano severo (entregas): 10.000 km ou 250 horas. Máximo: 12 meses. Sistema Euro 5 com pós-tratamento SCR (exige Arla 32). Óleo do motor com filtro: 13,0 L. Diferencial traseiro simples: referência em torno de 4,5 L (conferir na plaqueta do eixo e completar até a borda do bujão)."
    },
    filtros: {
      oleo: 'PSL283',
      ar: 'ARS9839',
      arSecundario: 'ASR839',
      combustivel: 'PSC75',
      sedimentador: {
        familia_PSD960: { tecfil: 'PSD960/1', authomix: 'FCO0960', mann: 'WK 1060/4', mahle: 'KC 507D', wega: 'FCD-2214', fram: 'PS10756', vox: 'FBS960/1' }
      }
    }
  },

  'Ford Cargo 1317e (Médio - Cummins ISBe 3.9 4 cil. - Euro 3)': {
    usaArla32: false,
    sistemas: [
      { sistema: 'Motor (Cummins ISBe 3.9 - 4 cilindros)', especificacao: 'SAE 15W-40 API CI-4', capacidade: '14,0 L', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual (Eaton / ZF)', especificacao: 'SAE 80W-90 API GL-4', capacidade: '7,0 L a 9,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (Eixo traseiro simples)', especificacao: 'SAE 85W-140 API GL-5', capacidade: '12,0 L (confirmar na plaqueta do eixo)', intervalo: '60.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo Orgânico (50/50)', capacidade: '26,0 L a 30,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 15.000 km. Urbano/Misto: 10.000 km. Severo (terra/obra): 7.500 km ou 250 horas. Máximo: 12 meses. Motor Cummins ISBe 3.9 (4 cilindros): 14,0 L com filtro. Diferencial traseiro simples: referência em torno de 12,0 L (conferir na plaqueta do eixo e completar até a borda do bujão)."
    },
    filtros: {
      oleo: 'PSL283',
      ar: 'ARS9839',
      arSecundario: 'ASR839',
      combustivel: 'PSC75',
      sedimentador: {
        familia_PSD470_comCopo: { tecfil: 'PSD470/1', authomix: 'FSE4701', mann: 'WK 1060/1', mahle: 'KC 126', wega: 'FCD-2203', fram: 'PS8048', vox: 'FBS470/1' },
        familia_PSD920_blindado: { tecfil: 'PSD920/1', authomix: 'FCO0920', mann: 'WK 1060/3', mahle: 'KC 276D', wega: 'FCD-2204', fram: 'PS10265', vox: 'FBS920/1' }
      }
    }
  },

  'Ford Cargo 1517e (Médio - Cummins ISBe 5.9 6 cil. - Euro 3)': {
    usaArla32: false,
    sistemas: [
      { sistema: 'Motor (Cummins ISBe 5.9 - 6 cilindros)', especificacao: 'SAE 15W-40 API CI-4', capacidade: '19,5 L', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual (Eaton / ZF)', especificacao: 'SAE 80W-90 API GL-4', capacidade: '7,0 L a 9,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (Eixo traseiro simples)', especificacao: 'SAE 85W-140 API GL-5', capacidade: '12,0 L (confirmar na plaqueta do eixo)', intervalo: '60.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo Orgânico (50/50)', capacidade: '26,0 L a 30,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 15.000 km. Urbano/Misto: 10.000 km. Severo (terra/obra): 7.500 km ou 250 horas. Máximo: 12 meses. Motor Cummins ISBe 5.9 (6 cilindros): 19,5 L com filtro. Diferencial traseiro simples: referência em torno de 12,0 L (conferir na plaqueta do eixo e completar até a borda do bujão)."
    },
    filtros: {
      oleo: 'PSL283',
      ar: 'ARS9839',
      arSecundario: 'ASR839',
      combustivel: 'PSC75',
      sedimentador: {
        familia_PSD470_comCopo: { tecfil: 'PSD470/1', authomix: 'FSE4701', mann: 'WK 1060/1', mahle: 'KC 126', wega: 'FCD-2203', fram: 'PS8048', vox: 'FBS470/1' },
        familia_PSD920_blindado: { tecfil: 'PSD920/1', authomix: 'FCO0920', mann: 'WK 1060/3', mahle: 'KC 276D', wega: 'FCD-2204', fram: 'PS10265', vox: 'FBS920/1' }
      }
    }
  },

  'Ford Cargo 1722 / 2422 / 2622 (Pesado - Série C 8.3 - Euro 3)': {
    usaArla32: false,
    sistemas: [
      { sistema: 'Motor (Cummins Série C 8.3)', especificacao: 'SAE 15W-40 API CI-4', capacidade: '23,8 L', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual (Eaton / ZF)', especificacao: 'SAE 80W-90 API GL-4', capacidade: '7,0 L a 9,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (Tração 4x2 / 6x2 / 6x4)', especificacao: 'SAE 85W-140 API GL-5', capacidade: '14,0 L (4x2) | 22,0 L (6x2/6x4 - confirmar na plaqueta)', intervalo: '60.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo Orgânico (50/50)', capacidade: '26,0 L a 30,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 15.000 km. Urbano/Misto: 10.000 km. Severo (terra/obra): 7.500 km ou 250 horas. Máximo: 12 meses. Diferencial: cerca de 14,0 L no eixo simples (4x2) e até 22,0 L no conjunto com tração/duplo eixo (conferir na plaqueta)."
    },
    filtros: {
      oleo: 'PSL909',
      ar: 'ARS9839',
      arSecundario: 'ASR839',
      combustivel: 'PSC76',
      sedimentador: {
        familia_PSD470_comCopo: { tecfil: 'PSD470/1', authomix: 'FSE4701', mann: 'WK 1060/1', mahle: 'KC 126', wega: 'FCD-2203', fram: 'PS8048', vox: 'FBS470/1' },
        familia_PSD920_blindado: { tecfil: 'PSD920/1', authomix: 'FCO0920', mann: 'WK 1060/3', mahle: 'KC 276D', wega: 'FCD-2204', fram: 'PS10265', vox: 'FBS920/1' }
      }
    }
  },

  'Ford Cargo 1622 / 2425 / 2630 / 4030 (Série C - Mecânico)': {
    usaArla32: false,
    sistemas: [
      { sistema: 'Motor (Cummins 6CT / 6CTAA 8.3)', especificacao: 'SAE 15W-40 API CI-4 / CH-4', capacidade: '20,0 L (cárter padrão) | 23,8 L (cárter fundo)', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual (Eaton RT-8908LL / FS-6306)', especificacao: 'SAE 80W-90 API GL-4 (ou SAE 50)', capacidade: '9,0 L a 13,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (Tração 4x2 / 6x4)', especificacao: 'SAE 85W-140 API GL-5', capacidade: '14,0 L (4x2) | 22,0 L (6x4 - confirmar na plaqueta)', intervalo: '60.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo Orgânico Long Life (50/50)', capacidade: '30,0 L a 34,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 15.000 km. Misto/Severo (terra / obra / canavieiro): 7.500 km ou 250 horas. Máximo: 12 meses. Óleo do motor varia conforme cárter (20,0 L ou 23,8 L com filtro). Diferencial: cerca de 14,0 L no eixo simples (4x2) e até 22,0 L no conjunto 6x4 (conferir na plaqueta)."
    },
    filtros: {
      oleo: 'PSL280 / PSL900',
      ar: { tecfil: 'AP9834 / ARS9834', authomix: 'FAR9834', mann: 'C 27 830', mahle: 'LX 965', wega: 'WAP-180', fram: 'CA5626PU', vox: 'HD9834' },
      arSecundario: 'ASR834',
      combustivel: 'PSC410 / PSC72',
      sedimentador: {
        familia_PSD420_antigo: { tecfil: 'PSD420', authomix: 'FSE420', mann: 'WK 1040', mahle: 'KC 83', wega: 'FCD-2040', fram: 'PS7171', vox: 'FBS420' },
        familia_PSD470_comCopo: { tecfil: 'PSD470/1', authomix: 'FSE4701', mann: 'WK 1060/1', mahle: 'KC 126', wega: 'FCD-2203', fram: 'PS8048', vox: 'FBS470/1' }
      }
    }
  },

  'Ford Cargo 2428 / 2628 (Euro 3 - Eletrônico)': {
    usaArla32: false,
    sistemas: [
      { sistema: 'Motor (Cummins ISBe 5.9)', especificacao: 'SAE 15W-40 API CI-4 / CJ-4', capacidade: '19,5 L', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual (Eaton RT / FTS-16108LL)', especificacao: 'SAE 80W-90 API GL-4 (ou SAE 50)', capacidade: '12,0 L a 13,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (Tração 6x2 / 6x4)', especificacao: 'SAE 85W-140 API GL-5', capacidade: '18,0 L (6x2) | 22,0 L (6x4 - total 2 eixos)', intervalo: '60.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo Orgânico Long Life (50/50)', capacidade: '28,0 L a 32,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 20.000 km. Misto/Urbano: 15.000 km. Severo (obra / fora de estrada / militar): 7.500 km ou 250 horas. Máximo: 12 meses. Caixa de ar varia conforme chassi/ano (ARS5376/ASR376 ou ARS9839/ASR839). Diferencial: ~18,0 L no 6x2 e ~22,0 L no 6x4 (conferir na plaqueta)."
    },
    filtros: {
      oleo: 'PSL283',
      ar: 'ARS5376 / ARS9839',
      arSecundario: 'ASR376 / ASR839',
      combustivel: 'PSC75',
      sedimentador: {
        familia_PSD960: { tecfil: 'PSD960/1', authomix: 'FCO0960', mann: 'WK 1060/4', mahle: 'KC 507D', wega: 'FCD-2214', fram: 'PS10756', vox: 'FBS960/1' },
        familia_PSD920_blindado: { tecfil: 'PSD920/1', authomix: 'FCO0920', mann: 'WK 1060/3', mahle: 'KC 276D', wega: 'FCD-2204', fram: 'PS10265', vox: 'FBS920/1' }
      }
    }
  },

  'Ford Cargo 1723 / 2423 / 2429 / 2629 (Euro 5 - Cummins ISB 6.7)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (Cummins ISB 6.7 - SCR)', especificacao: 'SAE 15W-40 / 10W-40 API CJ-4 / CK-4 (Low SAPS)', capacidade: '20,0 L', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual / Eaton', especificacao: 'SAE 80W-90 API GL-4', capacidade: '9,5 L a 13,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (4x2 / 6x2 / 6x4)', especificacao: 'SAE 85W-140 API GL-5', capacidade: '15,0 L (4x2) | 22,0 L (6x2/6x4 - confirmar na plaqueta)', intervalo: '40.000 km - 60.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo Orgânico Long Life (50/50)', capacidade: '32,0 L a 38,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 30.000 km. Distribuição/Misto: 15.000 km. Severo (basculante / fora de estrada): 10.000 km ou 300 horas. Máximo: 12 meses. Diferencial: ~15,0 L no eixo simples (4x2) e até ~22,0 L no conjunto com tração/duplo eixo (conferir na plaqueta)."
    },
    filtros: {
      oleo: 'PSL283',
      ar: 'ARS9842',
      arSecundario: 'ASR842',
      combustivel: 'PSC75',
      sedimentador: {
        familia_PSD960_medios: { tecfil: 'PSD960/1', authomix: 'FCO0960', mann: 'WK 1060/4', mahle: 'KC 507D', wega: 'FCD-2214', fram: 'PS10756', vox: 'FBS960/1' }
      }
    }
  },

  'Ford Cargo 3131 / 1933 (Euro 5 - Cummins ISL 8.9)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (Cummins ISL 8.9 - SCR)', especificacao: 'SAE 15W-40 / 10W-40 API CJ-4 / CK-4 (Low SAPS)', capacidade: '28,0 L', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Manual / Eaton', especificacao: 'SAE 80W-90 API GL-4', capacidade: '9,5 L a 13,0 L', intervalo: '60.000 km' },
      { sistema: 'Diferencial (Tração 4x2 / 6x4)', especificacao: 'SAE 85W-140 API GL-5', capacidade: '15,0 L (4x2 - 1933) | 22,0 L (6x4 - 3131 - confirmar na plaqueta)', intervalo: '40.000 km - 60.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo Orgânico Long Life (50/50)', capacidade: '32,0 L a 38,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Rodoviário: 30.000 km. Distribuição/Misto: 15.000 km. Severo (basculante / fora de estrada): 10.000 km ou 300 horas. Máximo: 12 meses. Diferencial: ~15,0 L no cavalo 4x2 (1933) e ~22,0 L no 6x4 (3131) (conferir na plaqueta)."
    },
    filtros: {
      oleo: 'PSL909',
      ar: 'ARS9842',
      arSecundario: 'ASR842',
      combustivel: 'PSC76',
      sedimentador: {
        familia_PSD980_pesados: { tecfil: 'PSD980', authomix: 'FCO0980', mann: 'WK 1080/7', mahle: 'KC 508D', wega: 'FCD-2215', fram: 'PS11234', vox: 'FBS980' }
      }
    }
  },

  'Ford Cargo 2042 / 2842 (Euro 5 - Cavalo-Mecânico)': {
    usaArla32: true,
    sistemas: [
      { sistema: 'Motor (FPT Cursor 10 10.3L - SCR)', especificacao: 'SAE 15W-40 / 10W-40 API CJ-4 / ACEA E7/E9', capacidade: '30,0 L', intervalo: 'Ver nota [1]' },
      { sistema: 'Câmbio Automatizado (ZF 12AS 2330TD Astronic)', especificacao: 'SAE 75W-80 Sintético API GL-4 (ZF TE-ML 02E)', capacidade: '11,0 L', intervalo: '120.000 km' },
      { sistema: 'Diferencial (Meritor MS 18X / MT 23-165)', especificacao: 'SAE 85W-140 API GL-5', capacidade: '18,0 L (4x2) / 30,0 L (6x2/6x4)', intervalo: '80.000 km' },
      { sistema: 'Arrefecimento', especificacao: 'Aditivo Orgânico Long Life (50/50)', capacidade: '42,0 L', intervalo: '2 anos' }
    ],
    notas: {
      1: "Motor FPT Cursor 10 (Euro 5 com sistema SCR / ARLA 32). Troca de óleo: Rodoviário 40.000 km; Misto/Severo 20.000 km."
    },
    filtros: {
      oleo: 'PSL300',
      ar: 'ARS9845',
      arSecundario: 'ASR845',
      combustivel: 'PSC355',
      sedimentador: {
        familia_PSD985: { tecfil: 'PSD985', mann: 'WK 11 001', mahle: 'KC 511D', wega: 'FCD-2218', vox: 'FBS985' }
      }
    }
  }
};