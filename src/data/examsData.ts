import { ExamPaper } from '../types';

export const EXAM_PAPERS: ExamPaper[] = [
  {
    id: '2025',
    title: 'Examen Final ELNF-1 — Session 2025',
    date: '22 janvier 2025',
    duration: '1h30',
    scaleLabel: 'Barème : Exo 1 (6 pts) · Exo 2 (6 pts) · Exo 3 (8 pts)',
    exercises: [
      {
        id: 'ex2025-1',
        numberLabel: 'Exercice 1',
        title: 'Écrêteur à diode idéale inversée',
        points: 6,
        schematicId: 'exam2025-ex1',
        graphId: 'exam2025-ex1-curves',
        given: ['V_e(t) = V_max·sin(ωt)', 'V_max = 10 V', 'E = 4 V', 'R = 10 kΩ', 'Diode D idéale'],
        questions: [
          'Tracer la caractéristique de transfert V_s = f(V_e) en précisant les valeurs numériques.',
          'Tracer la courbe représentative de V_s(t) en fonction du temps.',
        ],
        steps: [
          {
            title: 'Analyse de l’état de la diode',
            lines: [
              'Attention à l’orientation : la cathode est reliée à V_e et l’anode à la branche (E, R). V_s est prise aux bornes de (E + R).',
              '• Si V_e < E (4 V) : l’anode est à un potentiel supérieur à la cathode → D est passante (court-circuit). Donc V_s = V_e (jusqu’au minimum −10 V).',
              '• Si V_e ≥ E (4 V) : D est bloquée (circuit ouvert), aucun courant ne circule dans R (V_R = 0). Donc V_s = E = 4 V.',
            ],
          },
          {
            title: 'Valeurs caractéristiques des graphes',
            formula: 'V_s = V_e  pour −10 V ≤ V_e < 4 V   |   V_s = 4 V  pour 4 V ≤ V_e ≤ 10 V',
          },
        ],
        finalAnswer: 'V_s écrêtée en haut à +4 V · crête négative à −10 V',
      },
      {
        id: 'ex2025-2',
        numberLabel: 'Exercice 2',
        title: 'Analyse de réseau par Thévenin et Superposition',
        points: 6,
        schematicId: 's1-ex15',
        given: ['N = 10 mA', 'E = 10 V', 'R₁ = 10 kΩ', 'R₂ = 20 kΩ', 'X = 2 kΩ'],
        questions: [
          'Déterminer l’intensité I_X par le théorème de Thévenin.',
          'Retrouver I_X par le théorème de superposition.',
        ],
        steps: [
          {
            title: 'Simplification importante',
            lines: ['La source idéale de tension E = 10 V est en parallèle sur R₂ : le potentiel du nœud B est fixé à V_B = E = 10 V, indépendamment de R₂.'],
          },
          {
            title: '1. Théorème de Thévenin (X débranchée)',
            formula: 'V_A = N · R₁ = 10 mA × 10 kΩ = 100 V   |   E_th = V_A − V_B = 90 V   |   R_th = R₁ = 10 kΩ',
            result: 'I_X = E_th / (R_th + X) = 90 / (10 + 2) = 7,5 mA',
          },
          {
            title: '2. Théorème de superposition',
            formula: 'N seule (E = 0) : I_X′ = 10 × 10/12 = 8,333 mA   |   E seule (N = 0) : I_X″ = −10/12 = −0,833 mA',
            result: 'I_X = I_X′ + I_X″ = 7,5 mA',
          },
        ],
        finalAnswer: 'I_X = 7,5 mA (dirigé de A vers B)',
      },
      {
        id: 'ex2025-3',
        numberLabel: 'Exercice 3',
        title: 'Amplificateur Collecteur Commun à découplage partiel',
        points: 8,
        schematicId: 'bjt-cc-2025',
        given: ['β = 100', 'V_CC = 15 V', 'R₁ = 100 kΩ', 'R_E1 = R_E2 = 0,5 kΩ', 'R_L = 2 kΩ', 'h₁₁ = 1 kΩ', 'h₁₂ = 0', 'h₂₂ = 0'],
        questions: [
          'Statique : schéma équivalent, équation de la DCS et point Q au milieu de la DCS.',
          'Dynamique : identifier le montage (justifier), schéma équivalent, calculer A_v et R_e.',
        ],
        steps: [
          {
            title: '1. Régime statique',
            lines: ['Condensateurs ouverts. Résistance totale d’émetteur : R_E = R_E1 + R_E2 = 1 kΩ. En négligeant I_B devant I_C (I_E ≈ I_C) :'],
            formula: 'DCS : I_C = (V_CC − V_CE) / (R_E1 + R_E2) = 15 − V_CE [mA]',
            result: 'Milieu de DCS : V_CE0 = 7,5 V · I_C0 = 7,5 mA',
          },
          {
            title: '2. Identification & régime dynamique',
            lines: [
              'Le collecteur est relié directement à +V_CC (masse en dynamique), l’entrée est sur la base (via C₁) et la sortie sur l’émetteur (via C₂) : c’est un montage Collecteur Commun (CC).',
              'C_E court-circuite uniquement R_E2 : seule R_E1 reste en parallèle sur R_L.',
            ],
            formula: 'R = R_E1 // R_L = (0,5 × 2) / (0,5 + 2) = 0,4 kΩ = 400 Ω',
          },
          {
            title: '3. Gain en tension A_v et résistance d’entrée R_e',
            formula: 'A_v = (β+1)·R / [h₁₁ + (β+1)·R] = (101×400) / (1000 + 40400) = 40400 / 41400',
            result: 'A_v ≈ 0,976   |   R_e = R₁ // [h₁₁ + (β+1)·R] = 100 // 41,4 ≈ 29,28 kΩ',
          },
        ],
        finalAnswer: 'Q(7,5 V ; 7,5 mA) · Collecteur Commun · A_v ≈ 0,976 · R_e ≈ 29,28 kΩ',
      },
    ],
  },
  {
    id: '2024',
    title: 'Examen Final ELNF-1 — Session 2024',
    date: '23 janvier 2024',
    duration: '1h30',
    scaleLabel: 'Barème : Exo 1 (6 pts) · Exo 2 (6 pts) · Exo 3 (8 pts)',
    exercises: [
      {
        id: 'ex2024-1',
        numberLabel: 'Exercice 1',
        title: 'Réseau continu par Superposition et Norton',
        points: 6,
        schematicId: 's1-ex11',
        given: ['R₀ = 1 kΩ', 'R₁ = 2 kΩ', 'R_L = 2 kΩ', 'N₁ = 4 mA', 'E₁ = 10 V'],
        questions: [
          'Déterminer le courant dans R_L par le théorème de superposition.',
          'Vérifier par le théorème de Norton.',
        ],
        steps: [
          {
            title: '1. Superposition',
            formula: 'E₁ seule (N₁ ouvert) : I_L′ = 10/(1+2) = 10/3 mA   |   N₁ seule (E₁ = 0) : I_L″ = 4×1/(1+2) = 4/3 mA',
            result: 'I_L = 10/3 + 4/3 = 14/3 ≈ 4,67 mA',
          },
          {
            title: '2. Norton (R₁ en série avec N₁ n’intervient pas)',
            formula: 'I_N = E₁/R₀ + N₁ = 10 + 4 = 14 mA   |   R_N = R₀ = 1 kΩ',
            result: 'I_L = 14 × 1/(1+2) = 14/3 ≈ 4,67 mA',
          },
        ],
        finalAnswer: 'I_L = 14/3 ≈ 4,67 mA',
      },
      {
        id: 'ex2024-2',
        numberLabel: 'Exercice 2',
        title: 'Diode au silicium en série avec pile E = 8 V',
        points: 6,
        schematicId: 'exam2024-ex2',
        graphId: 'exam2024-ex2-curves',
        dataTable: {
          headers: ['V_d (V)', '0', '0,3', '0,6', '0,6', '0,6', '0,6'],
          rows: [['I_d (mA)', '0', '0', '0', '20', '40', '60']],
        },
        given: ['V_e(t) = 18·sin(ωt)', 'R = 200 Ω', 'E = 8 V'],
        questions: [
          'Déterminer la tension seuil V₀ et la résistance interne R_d de la diode.',
          'Tracer la caractéristique de transfert V_s = f(V_e).',
          'Tracer la tension V_s(t).',
        ],
        steps: [
          {
            title: '1 & 2. Modèle équivalent (1re approximation)',
            lines: ['Dès que le courant augmente (20, 40, 60 mA), la tension reste figée à 0,6 V :'],
            formula: 'V₀ = 0,6 V   |   R_d = ΔV_d / ΔI_d = 0 Ω',
          },
          {
            title: '3. Transfert V_s = f(V_e) et signal V_s(t)',
            lines: [
              'Maille directe : V_e = V₀ + E + V_s ⇒ la diode conduit si V_e > 0,6 + 8 = 8,6 V.',
              '• Si V_e ≤ 8,6 V : D bloquée → I = 0 ⇒ V_s = 0 V.',
              '• Si V_e > 8,6 V : D passante → V_s = V_e − 8,6 (crête = 18 − 8,6 = 9,4 V).',
            ],
          },
        ],
        finalAnswer: 'V₀ = 0,6 V · R_d = 0 Ω · Conduction pour V_e > 8,6 V (pic 9,4 V)',
      },
      {
        id: 'ex2024-3',
        numberLabel: 'Exercice 3',
        title: 'Amplificateur Émetteur Commun — Thévenin, Norton et R_s',
        points: 8,
        schematicId: 'bjt-ec',
        given: ['V_CC = 15 V', 'R_E = 150 Ω', 'R_C = 1 kΩ', 'R₁ = 10 kΩ', 'R₂ = 22 kΩ', 'R_L = 1 kΩ', 'V_BE = 0,7 V', 'h₁₁ = 1 kΩ', 'β = 100', 'h₁₂ = 0', 'h₂₂⁻¹ = ∞'],
        questions: [
          'Statique : avec I_p = 0,1 mA dans R₂, déterminer I_B0, I_C0 et V_CE0.',
          'Dynamique : identifier le montage, calculer E_T(V_e), N(V_e) et en déduire R_s.',
        ],
        steps: [
          {
            title: '1. Régime statique (I_p = 0,1 mA dans R₂)',
            formula: 'V_B = R₂·I_p = 22 kΩ × 0,1 mA = 2,2 V   |   V_E = V_B − V_BE = 1,5 V',
            result: 'I_E0 = 1,5/150 = 10 mA · I_B0 = 10/101 ≈ 99 µA · I_C0 ≈ 9,90 mA · V_CE0 = 15 − 1(9,90) − 0,15(10) = 3,60 V',
          },
          {
            title: '2. Régime dynamique (Émetteur Commun, R_E découplée par C_E)',
            lines: ['L’entrée est sur la base, la sortie sur le collecteur, l’émetteur est à la masse en alternatif : c’est un montage Émetteur Commun (EC).'],
            formula: 'v_e = h₁₁·i_b   ⇒   E_T = −R_C·β·i_b = −(β·R_C/h₁₁)·V_e = −100·V_e',
            result: 'N (R_L court-circuitée) = −(β/h₁₁)·V_e = −0,1·V_e [A]   ⇒   R_s = E_T / N = 1 kΩ (= R_C)',
          },
        ],
        finalAnswer: 'Q(3,60 V ; 9,90 mA) · E_T = −100·V_e · N = −0,1·V_e [A] · R_s = 1 kΩ',
      },
    ],
  },
];
