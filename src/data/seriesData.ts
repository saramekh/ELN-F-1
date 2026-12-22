import { ExerciseItem, SerieGroup } from '../types';

export const SERIE_GROUPS: SerieGroup[] = [
  {
    id: 's1',
    shortLabel: 'Série 1',
    title: 'Série 1 (Partie 2) — Régime Continu & Théorèmes Fondamentaux',
    subtitle: 'Thévenin, Norton, Superposition et transfert maximal de puissance',
    exerciseCount: 8,
  },
  {
    id: 's31',
    shortLabel: 'Série 3.1',
    title: 'Série 3.1 — Les Diodes (Partie 1)',
    subtitle: 'Caractéristique statique, résistance dynamique, point de fonctionnement et Zener',
    exerciseCount: 4,
  },
  {
    id: 's32',
    shortLabel: 'Série 3.P2-3',
    title: 'Série 3.P2-3 — Diodes, Zener, Redressement & Écrêtage',
    subtitle: 'Régulation, redresseurs simple/double alternance, filtrage et limiteurs',
    exerciseCount: 10,
  },
  {
    id: 's41',
    shortLabel: 'Série 4.1',
    title: 'Série 4.1 — Transistor Bipolaire en Régime Statique',
    subtitle: 'Types de polarisation, stabilité vis-à-vis de β, droite d’attaque et DCS',
    exerciseCount: 5,
  },
  {
    id: 's42',
    shortLabel: 'Série 4.2',
    title: 'Série 4.2 — Transistor Bipolaire en Régime Dynamique',
    subtitle: 'Amplificateurs EC (avec h₂₂⁻¹), Collecteur Commun et Base Commune',
    exerciseCount: 3,
  },
];

export const SERIES_EXERCISES: ExerciseItem[] = [
  // ============ SÉRIE 1 ============
  {
    id: 's1-ex10',
    serieId: 's1',
    numberLabel: 'Exercice 10',
    title: 'Thévenin et Norton sur réseau à deux sources de tension',
    topic: 'Thévenin · Norton',
    schematicId: 's1-ex10',
    given: ['E₁ = 10 V', 'R₁ = 20 kΩ', 'E₂ = 5 V', 'R₂ = 1 kΩ', 'R₃ = 20 kΩ'],
    questions: [
      'Déterminer l’intensité I₃ qui traverse R₃ par le théorème de Thévenin.',
      'Déterminer l’intensité I₃ par le théorème de Norton.',
    ],
    steps: [
      {
        title: '1. Méthode de Thévenin (R₃ débranchée)',
        lines: [
          'En éteignant E₁ et E₂ (courts-circuits), R₁ et R₂ sont en parallèle :',
          'La tension à vide aux bornes de R₃ s’obtient par le théorème de Millman :',
        ],
        formula: 'R_th = R₁ // R₂ = (20×1)/21 = 20/21 ≈ 0,952 kΩ   |   E_th = (10/20 + 5/1)/(1/20 + 1/1) = 110/21 ≈ 5,238 V',
        result: 'I₃ = E_th / (R_th + R₃) = (110/21) / (20/21 + 20) = 110 / 440 = 0,25 mA',
      },
      {
        title: '2. Méthode de Norton (R₃ court-circuitée)',
        lines: [
          'Le courant de court-circuit dans la branche de R₃ vaut la somme des courants fournis par E₁ et E₂ :',
        ],
        formula: 'I_N = E₁/R₁ + E₂/R₂ = 10/20 + 5/1 = 5,5 mA   |   R_N = R_th = 20/21 kΩ',
        result: 'I₃ = I_N · R_N / (R_N + R₃) = 5,5 × (20/21) / (440/21) = 0,25 mA',
      },
    ],
    finalAnswer: 'I₃ = 0,25 mA (250 µA)',
  },
  {
    id: 's1-ex11',
    serieId: 's1',
    numberLabel: 'Exercice 11',
    title: 'Norton et Thévenin avec source de courant en série avec R₁',
    topic: 'Norton · Thévenin',
    schematicId: 's1-ex11',
    given: ['R₀ = 1 kΩ', 'R₁ = 2 kΩ', 'R_L = 2 kΩ', 'N₁ = 4 mA', 'E₁ = 10 V'],
    questions: [
      'Déterminer le courant I_L qui traverse R_L par le théorème de Norton.',
      'Vérifier par le théorème de Thévenin.',
    ],
    steps: [
      {
        title: 'Observation clé',
        lines: [
          'La résistance R₁ est en série avec une source idéale de courant N₁ : elle n’affecte ni le courant injecté dans le nœud supérieur (toujours N₁), ni la résistance équivalente vue de R_L (branche ouverte quand N₁ est éteinte).',
        ],
      },
      {
        title: '1. Norton',
        formula: 'I_N = E₁/R₀ + N₁ = 10/1 + 4 = 14 mA   |   R_N = R₀ = 1 kΩ',
        result: 'I_L = I_N · R_N / (R_N + R_L) = 14 × 1 / (1 + 2) = 14/3 ≈ 4,67 mA',
      },
      {
        title: '2. Thévenin',
        formula: 'R_th = R₀ = 1 kΩ   |   E_th = R_th · I_N = 1 × 14 = 14 V',
        result: 'I_L = E_th / (R_th + R_L) = 14 / (1 + 2) = 14/3 ≈ 4,67 mA',
      },
    ],
    finalAnswer: 'I_L = 14/3 ≈ 4,67 mA',
  },
  {
    id: 's1-ex12',
    serieId: 's1',
    numberLabel: 'Exercice 12',
    title: 'Superposition sur le réseau de l’exercice 10',
    topic: 'Superposition',
    schematicId: 's1-ex10',
    given: ['E₁ = 10 V', 'R₁ = 20 kΩ', 'E₂ = 5 V', 'R₂ = 1 kΩ', 'R₃ = 20 kΩ'],
    questions: ['Déterminer l’intensité I₃ qui traverse R₃ par le théorème de superposition.'],
    steps: [
      {
        title: 'État 1 : E₁ seule active (E₂ court-circuitée)',
        formula: 'R_eq1 = R₂ // R₃ = 20/21 kΩ   |   V_1 = E₁ · R_eq1/(R₁+R_eq1) = 10/22 = 5/11 V',
        result: 'I₃′ = V_1 / R₃ = (5/11)/20 = 1/44 ≈ 0,0227 mA',
      },
      {
        title: 'État 2 : E₂ seule active (E₁ court-circuitée)',
        formula: 'R_eq2 = R₁ // R₃ = 10 kΩ   |   V_2 = E₂ · R_eq2/(R₂+R_eq2) = 50/11 V',
        result: 'I₃″ = V_2 / R₃ = (50/11)/20 = 5/22 = 10/44 ≈ 0,2273 mA',
      },
      {
        title: 'Somme algébrique',
        result: 'I₃ = I₃′ + I₃″ = 1/44 + 10/44 = 11/44 = 0,25 mA',
      },
    ],
    finalAnswer: 'I₃ = 0,25 mA',
  },
  {
    id: 's1-ex13',
    serieId: 's1',
    numberLabel: 'Exercice 13',
    title: 'Superposition sur le réseau de l’exercice 11',
    topic: 'Superposition',
    schematicId: 's1-ex11',
    given: ['R₀ = 1 kΩ', 'R₁ = 2 kΩ', 'R_L = 2 kΩ', 'N₁ = 4 mA', 'E₁ = 10 V'],
    questions: ['Déterminer le courant I_L qui traverse R_L par le théorème de superposition.'],
    steps: [
      {
        title: 'État 1 : E₁ seule (N₁ ouvert)',
        formula: 'I_L′ = E₁ / (R₀ + R_L) = 10 / (1 + 2) = 10/3 ≈ 3,33 mA',
      },
      {
        title: 'État 2 : N₁ seule (E₁ court-circuitée)',
        lines: ['Le courant N₁ se partage entre R₀ et R_L (diviseur de courant) :'],
        formula: 'I_L″ = N₁ · R₀ / (R₀ + R_L) = 4 × 1 / (1 + 2) = 4/3 ≈ 1,33 mA',
      },
      {
        title: 'Somme',
        result: 'I_L = 10/3 + 4/3 = 14/3 ≈ 4,67 mA',
      },
    ],
    finalAnswer: 'I_L = 14/3 ≈ 4,67 mA',
  },
  {
    id: 's1-ex14',
    serieId: 's1',
    numberLabel: 'Exercice 14',
    title: 'Superposition avec source liée E′ = K₀·I',
    topic: 'Superposition · Source liée',
    given: ['R₁ = 2 kΩ', 'R₂ = 1 kΩ', 'r = 1 kΩ', 'K₀ = 2 kΩ', 'N = 3 mA', 'E = 10 V', 'E′ = K₀·I'],
    questions: ['Déterminer par superposition le courant I qui traverse la branche AB.'],
    steps: [
      {
        title: 'Règle importante',
        lines: ['La source dépendante E′ = K₀·I reste ACTIVE dans chaque état de superposition.'],
      },
      {
        title: 'État 1 : E seule active (N ouvert)',
        lines: ['Maille globale de gauche à droite : E − (r + R₁)·I′ − R₂·I′ − K₀·I′ = 0'],
        formula: 'I′ = E / (r + R₁ + R₂ + K₀) = 10 / (1 + 2 + 1 + 2) = 10/6 ≈ 1,667 mA',
      },
      {
        title: 'État 2 : N seule active (E court-circuitée)',
        lines: ['Loi des nœuds en B : I″ + N = (V_B″ − K₀·I″) / R₂ avec V_B″ = −(r + R₁)·I″'],
        formula: 'I″ · (r + R₁ + R₂ + K₀) = −R₂ · N   ⇒   I″ = −3 / 6 = −0,5 mA',
      },
      {
        title: 'Superposition',
        result: 'I = I′ + I″ = 10/6 − 3/6 = 7/6 ≈ 1,167 mA',
      },
    ],
    finalAnswer: 'I = 7/6 ≈ 1,167 mA',
  },
  {
    id: 's1-ex15',
    serieId: 's1',
    numberLabel: 'Exercice 15',
    title: 'Courant I_X par Thévenin, Norton et Superposition',
    topic: 'Thévenin · Norton · Superposition',
    schematicId: 's1-ex15',
    given: ['E = 10 V', 'η = 10 mA', 'R₁ = 10 kΩ', 'R₂ = 20 kΩ', 'X = 2 kΩ'],
    questions: [
      'Déterminer I_X par Thévenin.',
      'Déterminer I_X par Norton.',
      'Vérifier par superposition.',
    ],
    steps: [
      {
        title: 'Remarque sur R₂',
        lines: ['La source idéale de tension E est en parallèle sur R₂ : le potentiel en B vaut toujours V_B = E = 10 V. R₂ n’influence donc pas I_X.'],
      },
      {
        title: '1. Thévenin (X débranchée)',
        formula: 'V_A = η·R₁ = 10×10 = 100 V   |   E_th = V_A − V_B = 100 − 10 = 90 V   |   R_th = R₁ = 10 kΩ',
        result: 'I_X = E_th / (R_th + X) = 90 / (10 + 2) = 7,5 mA',
      },
      {
        title: '2. Norton',
        formula: 'I_N = E_th / R_th = 90/10 = 9 mA   |   R_N = 10 kΩ',
        result: 'I_X = 9 × 10 / (10 + 2) = 7,5 mA',
      },
      {
        title: '3. Superposition',
        formula: 'I_X′ (η seule) = 10 × 10/12 = 8,333 mA   |   I_X″ (E seule) = −10/12 = −0,833 mA',
        result: 'I_X = 8,333 − 0,833 = 7,5 mA',
      },
    ],
    finalAnswer: 'I_X = 7,5 mA',
  },
  {
    id: 's1-ex16',
    serieId: 's1',
    numberLabel: 'Exercice 16',
    title: 'Adaptation d’impédance et puissance maximale',
    topic: 'Thévenin · Norton · Puissance max',
    given: ['R₁ = 2 kΩ', 'R₂ = 2 kΩ', 'Source de tension E en série avec R₁', 'Charge variable R_L'],
    questions: [
      'Interrupteur k ouvert : déterminer Thévenin et Norton vus de A et B.',
      'Exprimer U_L en fonction de R_L.',
      'Exprimer la puissance P_L et calculer P_max.',
    ],
    steps: [
      {
        title: '1. Thévenin et Norton',
        formula: 'E_th = E · R₂/(R₁+R₂) = E/2   |   R_th = R_N = R₁ // R₂ = 1 kΩ   |   I_N = E / R₁ = E / 2000 [A]',
      },
      {
        title: '2. Tension U_L(R_L)',
        formula: 'U_L = E_th · R_L / (R_th + R_L) = (E/2) · R_L / (1 kΩ + R_L)',
        note: 'U_L croît de 0 V (R_L = 0) vers E/2 (R_L → ∞), et vaut E/4 lorsque R_L = 1 kΩ.',
      },
      {
        title: '3. Puissance maximale',
        formula: 'P_L = E_th² · R_L / (R_th + R_L)²   ⇒   dP_L/dR_L = 0 pour R_L = R_th = 1 kΩ',
        result: 'P_max = E_th² / (4·R_th) = E² / (16 × 10³) [W]',
      },
    ],
    finalAnswer: 'R_L = 1 kΩ  ⇒  P_max = E² / 16 000 W',
  },
  {
    id: 's1-ex17',
    serieId: 's1',
    numberLabel: 'Exercice 17',
    title: 'Pont résistif — vérification d’équivalence Thévenin / Norton',
    topic: 'Thévenin · Norton',
    given: ['R₁ = R₃ = R₄ = 2 kΩ', 'R₂ = R_L = 1 kΩ', 'e = 1 V'],
    questions: [
      'Calculer E_T vu par R_L.',
      'Calculer le courant de Norton η.',
      'Calculer R_T et vérifier l’équivalence E_T = R_T · η.',
    ],
    steps: [
      {
        title: '1. Tension de Thévenin E_T (R_L débranchée)',
        lines: ['R₄ et R₂ sont en série (3 kΩ), en parallèle avec R₁ (2 kΩ) : R_124 = 2 // 3 = 1,2 kΩ.'],
        formula: 'V₂ = e · R₃/(R₃+R_124) = 2/3,2 = 0,625 V   |   I_42 = (1−0,625)/3 = 0,125 mA',
        result: 'E_T = e − R₄ · I_42 = 1 − 2×0,125 = 0,75 V',
      },
      {
        title: '2. Courant de Norton η (R_L court-circuitée)',
        lines: ['Avec la sortie à la masse, R₂ // R₃ = 1 // 2 = 2/3 kΩ.'],
        formula: 'I₄ = e/R₄ = 0,5 mA   |   V₂ = e·(2/3)/(2+2/3) = 0,25 V   |   I₂ = V₂/R₂ = 0,25 mA',
        result: 'η = I₄ + I₂ = 0,5 + 0,25 = 0,75 mA',
      },
      {
        title: '3. Résistance R_T & vérification',
        formula: 'R_T = R₄ // [R₂ + (R₁ // R₃)] = 2 // [1 + 1] = 1 kΩ',
        result: 'Vérification : E_T / η = 0,75 V / 0,75 mA = 1 kΩ = R_T ✓   (I_L = 0,375 mA)',
      },
    ],
    finalAnswer: 'E_T = 0,75 V · η = 0,75 mA · R_T = 1 kΩ',
  },

  // ============ SÉRIE 3.1 ============
  {
    id: 's31-ex1',
    serieId: 's31',
    numberLabel: 'Exercice 1',
    title: 'Relevé expérimental d’une diode au silicium',
    topic: 'Caractéristique · r_d · Droite de charge',
    dataTable: {
      headers: ['V_d (V)', '0,58', '0,60', '0,70', '0,78'],
      rows: [['I_d (A)', '0,6', '1', '3', '4']],
    },
    given: ['E = 1 V', 'R = 0,33 Ω'],
    questions: [
      'Déterminer r_d pour 0,6 A < I_d < 3 A.',
      'Déterminer la tension seuil V_s et le schéma équivalent.',
      'Déterminer le point de fonctionnement (I_d, V_d) pour E = 1 V et R = 0,33 Ω.',
    ],
    steps: [
      {
        title: '1. Résistance dynamique r_d',
        formula: 'r_d = ΔV_d / ΔI_d = (0,70 − 0,58) / (3 − 0,6) = 0,12 / 2,4 = 0,05 Ω',
      },
      {
        title: '2. Tension seuil V_s et modèle',
        formula: 'V_s = V_d − r_d · I_d = 0,60 − 0,05 × 1 = 0,55 V',
        note: 'Schéma équivalent : source V_s = 0,55 V en série avec r_d = 0,05 Ω.',
      },
      {
        title: '3. Point de fonctionnement',
        formula: 'I_d = (E − V_s) / (R + r_d) = (1 − 0,55) / (0,33 + 0,05) = 0,45 / 0,38 ≈ 1,184 A',
        result: 'V_d = 0,55 + 0,05 × 1,184 ≈ 0,609 V',
      },
    ],
    finalAnswer: 'r_d = 0,05 Ω · V_s = 0,55 V · Q(0,609 V ; 1,184 A)',
  },
  {
    id: 's31-ex2',
    serieId: 's31',
    numberLabel: 'Exercice 2',
    title: 'Tension V_d et puissance dissipée dans une diode réelle',
    topic: '2e approximation · Puissance',
    given: ['E = 6 V', 'R = 1 kΩ', 'Caractéristique linéaire : (0,6 V ; 0 mA) et (1,1 V ; 15 mA)'],
    questions: [
      'Donner le circuit équivalent de la diode.',
      'Calculer la tension V_d et la puissance dissipée P_d.',
    ],
    steps: [
      {
        title: '1. Paramètres de la diode',
        formula: 'V₀ = 0,6 V   |   r_d = (1,1 − 0,6) / 15 mA = 33,33 Ω',
      },
      {
        title: '2. Courant, tension et puissance',
        formula: 'I_d = (6 − 0,6) / (1000 + 33,33) ≈ 5,226 mA   |   V_d = 0,6 + 33,33×0,005226 ≈ 0,774 V',
        result: 'P_d = V_d · I_d = 0,774 × 5,226 ≈ 4,05 mW',
      },
    ],
    finalAnswer: 'V_d ≈ 0,774 V · P_d ≈ 4,05 mW',
  },
  {
    id: 's31-ex3',
    serieId: 's31',
    numberLabel: 'Exercice 3',
    title: 'Résistance minimale de protection R_p',
    topic: 'Protection · I_dmax',
    given: ['E = 5 V', 'I_dmax = 115 mA', 'Caractéristique : (0,7 V ; 0 mA) et (1 V ; 20 mA)'],
    questions: [
      'Calculer I_d si R_p = 100 Ω.',
      'Calculer la résistance minimale de protection R_pmin.',
    ],
    steps: [
      {
        title: 'Modèle de la diode',
        formula: 'V₀ = 0,7 V   |   r_d = (1 − 0,7) / 0,02 = 15 Ω',
      },
      {
        title: '1. Courant pour R_p = 100 Ω',
        result: 'I_d = (5 − 0,7) / (100 + 15) = 4,3 / 115 ≈ 37,39 mA',
      },
      {
        title: '2. Protection pour I_dmax = 115 mA',
        result: 'R_pmin = (E − V₀)/I_dmax − r_d = 4,3/0,115 − 15 ≈ 22,39 Ω',
      },
    ],
    finalAnswer: 'I_d ≈ 37,39 mA · R_pmin ≈ 22,39 Ω',
  },
  {
    id: 's31-ex4',
    serieId: 's31',
    numberLabel: 'Exercice 4',
    title: 'Diode Zener idéale et réelle',
    topic: 'Diode Zener',
    schematicId: 'zener-reg',
    given: ['V₁ = 50 V', 'R = 4 kΩ', 'V_Z0 = 25 V'],
    questions: [
      'Déterminer U_Z lorsque la diode Zener est idéale.',
      'Déterminer U_Z lorsque r_Z = 10 Ω.',
    ],
    steps: [
      {
        title: '1. Zener idéale (V₁ > V_Z0)',
        result: 'U_Z = V_Z0 = 25 V',
      },
      {
        title: '2. Zener réelle (r_Z = 10 Ω)',
        formula: 'I_Z = (V₁ − V_Z0) / (R + r_Z) = (50 − 25) / 4010 ≈ 6,234 mA',
        result: 'U_Z = V_Z0 + r_Z · I_Z = 25 + 10 × 0,006234 ≈ 25,062 V',
      },
    ],
    finalAnswer: 'U_Z = 25 V (idéale) · U_Z ≈ 25,062 V (r_Z = 10 Ω)',
  },

  // ============ SÉRIE 3.P2-3 ============
  {
    id: 's32-ex5',
    serieId: 's32',
    numberLabel: 'Exercice 5',
    title: 'Diode réelle en série avec pile E = 15 V',
    topic: 'Point de fonctionnement · V_s(V_e)',
    given: ['R = 180 Ω', 'E = 15 V', 'A(0,6 V ; 0 mA), B(1,2 V ; 50 mA)', 'I_dmax = 50 mA'],
    questions: [
      'Pour V_e = 20 V, déterminer le point de fonctionnement.',
      'Exprimer la fonction V_s = f(V_e) pour 0 ≤ V_e ≤ V_emax.',
    ],
    steps: [
      {
        title: '1. Modèle et point pour V_e = 20 V',
        formula: 'V₀ = 0,6 V   |   r_d = (1,2 − 0,6)/0,05 = 12 Ω',
        result: 'I_d = (20 − 15 − 0,6)/(180 + 12) = 4,4/192 ≈ 22,92 mA  |  V_d ≈ 0,875 V  |  V_s = 15,875 V',
      },
      {
        title: '2. Domaine et courbe V_s = f(V_e)',
        formula: 'V_emax = 15 + 0,6 + (180+12)×0,05 = 25,2 V',
        lines: [
          '• 0 ≤ V_e ≤ 15,6 V : diode bloquée → V_s = V_e.',
          '• 15,6 V ≤ V_e ≤ 25,2 V : diode passante → V_s = 15,6 + (12/192)·(V_e − 15,6) = 14,625 + 0,0625·V_e (atteint 16,2 V à V_e = 25,2 V).',
        ],
      },
    ],
    finalAnswer: 'Q(0,875 V ; 22,92 mA) · V_emax = 25,2 V',
  },
  {
    id: 's32-ex6',
    serieId: 's32',
    numberLabel: 'Exercice 6',
    title: 'Dimensionnement et stabilisation par diode Zener',
    topic: 'Zener · Puissance max',
    schematicId: 'zener-reg',
    given: ['Partie 1 : V_Z0 = 15 V, P_Zmax = 0,5 W, V₁ = 40 V', 'Partie 2 : V_Z0 = 18 V, Z_Z = 2 Ω, R = 68 Ω'],
    questions: [
      'Déterminer R_min protégeant la diode.',
      'Pour R = 2 kΩ, calculer I_Z et P_Z.',
      'Partie 2 : calculer I_Z et V′_Z pour V₁ = 27 V puis V′_Z pour V₁ = 40 V. Conclure.',
    ],
    steps: [
      {
        title: '1 & 2. Protection et régime nominal',
        formula: 'I_Zmax = P_Zmax/V_Z0 = 0,5/15 = 33,33 mA   ⇒   R_min = (40−15)/0,03333 = 750 Ω',
        result: 'Pour R = 2 kΩ : I_Z = 25/2000 = 12,5 mA  |  P_Z = 15 × 0,0125 = 0,1875 W < 0,5 W',
      },
      {
        title: '3. Influence de V₁ sur V′_Z',
        formula: 'V₁ = 27 V : I_Z = (27−18)/(68+2) = 128,6 mA  ⇒  V′_Z = 18 + 2×0,1286 ≈ 18,257 V',
        result: 'V₁ = 40 V : I_Z = (40−18)/70 = 314,3 mA  ⇒  V′_Z = 18 + 2×0,3143 ≈ 18,629 V',
      },
    ],
    finalAnswer: 'R_min = 750 Ω · ΔV₁ = +13 V (+48 %) mais ΔV′_Z = +0,37 V (+2 %)',
  },
  {
    id: 's32-ex7',
    serieId: 's32',
    numberLabel: 'Exercice 7',
    title: 'Caractéristique expérimentale Zener et régulation amont',
    topic: 'Zener · Régulation amont',
    dataTable: {
      headers: ['U (V)', '0', '7', '7,6', '8', '8', '8,3', '8,5'],
      rows: [['I (mA)', '0', '0,1', '0,5', '4', '10', '30', '50']],
    },
    given: ['R = 190 Ω', 'I_Zmax = 50 mA'],
    questions: [
      'Déterminer V_Z et r_Z de U_Z = V_Z + r_Z·I_Z pour U_Z ≥ 8 V.',
      'Étudier U₂ = f(U₁) jusqu’à I_Z = 50 mA.',
    ],
    steps: [
      {
        title: '1. Constantes V_Z et r_Z',
        formula: 'r_Z = (8,5 − 8,0) / (50 − 10) mA = 0,5 / 0,04 = 12,5 Ω',
        result: 'V_Z = 8,0 − 12,5 × 0,01 = 7,875 V (≈ 8 V au coude)',
      },
      {
        title: '2. Régulation amont (R = 190 Ω)',
        lines: [
          '• 0 ≤ U₁ ≤ 8 V : DZ bloquée → U₂ = U₁.',
          '• 8 V < U₁ ≤ U₁max : DZ en avalanche, I_Z = (U₁ − V_Z) / (R + r_Z).',
        ],
        result: 'À I_Z = 50 mA : U₁max = 7,875 + 202,5 × 0,05 = 18,0 V et U₂max = 8,5 V',
      },
    ],
    finalAnswer: 'r_Z = 12,5 Ω · V_Z = 7,875 V · U₁max = 18 V',
  },
  {
    id: 's32-ex8',
    serieId: 's32',
    numberLabel: 'Exercice 8',
    title: 'Redresseur simple alternance (idéal et avec seuil)',
    topic: 'Redressement',
    given: ['R = 1 kΩ', 'V_e(t) = 5·sin(ωt)', 'Cas (b) : V_seuil = 0,6 V, r_d = 0'],
    questions: ['Analyser le circuit et donner V_s(t) dans les deux cas.'],
    steps: [
      {
        title: 'Cas (a) : diode idéale',
        lines: ['V_e > 0 → D passante : V_s(t) = V_e(t) (crête +5 V).', 'V_e ≤ 0 → D bloquée : V_s(t) = 0 V.'],
      },
      {
        title: 'Cas (b) : V_seuil = 0,6 V',
        lines: ['V_e > 0,6 V → D passante : V_s(t) = V_e(t) − 0,6 V (crête +4,4 V).', 'V_e ≤ 0,6 V → D bloquée : V_s(t) = 0 V.'],
      },
    ],
    finalAnswer: 'Crête : 5 V (idéale) · 4,4 V (V_seuil = 0,6 V)',
  },
  {
    id: 's32-ex9',
    serieId: 's32',
    numberLabel: 'Exercice 9',
    title: 'Écrêteurs parallèles (a) sans R₂ et (b) avec R₂',
    topic: 'Écrêtage · Diviseur',
    given: ['V_e(t) = 28·sin(ωt)', 'E = 5 V', 'R₁ = 300 Ω', 'R₂ = 100 Ω', 'D idéale (pointe vers le haut)'],
    questions: ['Analyser le fonctionnement et tracer V_s1(t) et V_s2(t).'],
    steps: [
      {
        title: 'Montage (a) sans R₂',
        lines: [
          'L’anode de D est à +5 V : D conduit dès que V_e < 5 V → V_s1 = 5 V.',
          'Quand V_e ≥ 5 V : D bloquée → V_s1 = V_e (crête +28 V).',
        ],
      },
      {
        title: 'Montage (b) avec R₂ = 100 Ω',
        formula: 'D bloquée : V_s2 = V_e · R₂/(R₁+R₂) = V_e / 4   ⇒   seuil de bascule : V_e/4 = 5 V ⇔ V_e = 20 V',
        lines: [
          '• V_e < 20 V : D passante → V_s2 = 5 V.',
          '• V_e ≥ 20 V : D bloquée → V_s2 = 0,25·V_e (crête à 28/4 = 7 V).',
        ],
      },
    ],
    finalAnswer: 'a) V_s1 ∈ [5 V ; 28 V] · b) V_s2 ∈ [5 V ; 7 V]',
  },
  {
    id: 's32-ex10',
    serieId: 's32',
    numberLabel: 'Exercice 10',
    title: 'Double écrêteur asymétrique (+10 V / −5 V)',
    topic: 'Écrêtage double',
    graphId: 's32-ex10-curves',
    given: ['V_e(t) = 15·sin(ωt)', 'E₁ = 10 V', 'E₂ = 5 V', 'Diodes idéales'],
    questions: ['Analyser le montage et tracer V_s(t).'],
    steps: [
      {
        title: 'Trois régimes de fonctionnement',
        lines: [
          '• V_e > +10 V : D₁ passante, D₂ bloquée → V_s = +10 V.',
          '• −5 V ≤ V_e ≤ +10 V : D₁ et D₂ bloquées → V_s = V_e.',
          '• V_e < −5 V : D₂ passante, D₁ bloquée → V_s = −5 V.',
        ],
      },
    ],
    finalAnswer: 'Signal écrêté entre −5 V et +10 V',
  },
  {
    id: 's32-ex11',
    serieId: 's32',
    numberLabel: 'Exercice 11',
    title: 'Redresseur avec filtrage par condensateur (détecteur de crête)',
    topic: 'Filtrage RC',
    given: ['V_e sinusoïdale de crête V_emax', 'Diode idéale', 'C déchargé à t = 0'],
    questions: ['Analyser le montage et expliquer l’allure de V_s(t).'],
    steps: [
      {
        title: '1. Phase de charge',
        lines: ['Pendant le premier quart de période (0 → T/4), D conduit et le condensateur C se charge instantanément jusqu’à V_s = V_emax.'],
      },
      {
        title: '2. Phase de décharge',
        lines: ['Dès que V_e redescend en dessous de u_C, la diode se bloque. C se décharge exponentiellement dans R : V_s(t) = V_emax·exp(−(t − t₀)/(RC)), jusqu’à la recharge sur la crête positive suivante.'],
      },
    ],
    finalAnswer: 'Maintien proche de V_emax avec ondulation exponentielle (période T)',
  },
  {
    id: 's32-ex12',
    serieId: 's32',
    numberLabel: 'Exercice 12',
    title: 'Alimentation simple alternance — I_moy, I_eff, F et τ',
    topic: 'Redressement · Facteur de forme',
    given: ['Transformateur parfait', 'r_d = 25 Ω', 'R_u = 400 Ω', 'V_eff = 300 V'],
    questions: [
      'Calculer le courant moyen dans la charge.',
      'Calculer le courant efficace.',
      'Calculer le facteur de forme F et le taux d’ondulation τ.',
    ],
    steps: [
      {
        title: 'Courant crête',
        formula: 'V_M = 300√2 ≈ 424,26 V   |   I_M = V_M / (r_d + R_u) = 424,26 / 425 ≈ 0,9983 A',
      },
      {
        title: 'Valeurs moyenne et efficace',
        formula: 'I_moy = I_M / π ≈ 0,3178 A   |   I_eff = I_M / 2 ≈ 0,4991 A',
      },
      {
        title: 'Facteur de forme et taux d’ondulation',
        result: 'F = I_eff/I_moy = π/2 ≈ 1,571   |   τ = √(F² − 1) ≈ 1,211 (121,1 %)',
      },
    ],
    finalAnswer: 'I_moy ≈ 0,318 A · I_eff ≈ 0,499 A · F ≈ 1,57 · τ ≈ 121 %',
  },
  {
    id: 's32-ex13',
    serieId: 's32',
    numberLabel: 'Exercice 13',
    title: 'Angle de blocage α et ondulation d’un filtre RC',
    topic: 'Filtrage · Calcul de α',
    given: ['V(t) = 200·sin(100t)', 'R = 1 kΩ', 'C = 10 µF (puis 200 µF)', 'ω = 100 rad/s'],
    questions: [
      'Déterminer l’angle α = ωt d’extinction de la diode.',
      'Étudier le cas C = 200 µF.',
      'Calculer l’ondulation crête-à-crête 2ΔU et le facteur de forme F.',
    ],
    steps: [
      {
        title: '1. Angle d’extinction α (pour C = 10 µF)',
        lines: ['La diode se bloque quand i = i_R + i_C = 0 : (V_M/R)·sin α + C·V_M·ω·cos α = 0'],
        formula: 'tan α = −R·C·ω = −(1000 × 10×10⁻⁶ × 100) = −1',
        result: 'α = 3π/4 = 135° (≈ 2,356 rad)',
      },
      {
        title: '2. Cas C = 200 µF (RCω = 20 ≫ 1)',
        lines: ['tan α = −20 ⇒ α ≈ 92,86° : la diode ne conduit que sur de brèves impulsions près des crêtes, U_R reste quasi continue ≈ 200 V.'],
      },
      {
        title: '3. Ondulation 2ΔU et facteur de forme F',
        formula: 'T = 2π/ω = 62,83 ms   |   Décharge exacte : 2ΔU ≈ V_M(1 − e^(−T/RC)) = 200(1 − e^(−2π/20)) ≈ 53,9 V',
        note: 'En approximation linéaire : 2ΔU ≈ V_M/(fRC) = 2πV_M/(RCω) ≈ 62,8 V. Avec ΔU = 26,95 V et U_moy = 173,05 V : F = √(1 + (ΔU/√3 / U_moy)²) ≈ 1,004.',
      },
    ],
    finalAnswer: 'α = 135° (10 µF) · 2ΔU ≈ 53,9 V (200 µF) · F ≈ 1,004',
  },
  {
    id: 's32-ex14',
    serieId: 's32',
    numberLabel: 'Exercice 14',
    title: 'Écrêteur à diode Zener sur signal carré ±5 V',
    topic: 'Zener · Signal carré',
    given: ['V_Z = 3 V', 'r_Z négligée', 'V_e : signal carré +5 V / −5 V'],
    questions: ['Analyser le montage et donner l’allure de V_s(t).'],
    steps: [
      {
        title: 'Alternance positive (+5 V)',
        lines: ['La Zener est polarisée en inverse avec V_e = 5 V > V_Z = 3 V → elle régule : V_s = +3 V.'],
      },
      {
        title: 'Alternance négative (−5 V)',
        lines: ['La Zener est polarisée en directe : V_s ≈ −0,7 V (diode au silicium) — ou V_s = 0 V si l’on suppose la jonction directe idéale.'],
      },
    ],
    finalAnswer: 'V_s = +3 V (alt. +) · V_s ≈ −0,7 V ou 0 V (alt. −)',
  },

  // ============ SÉRIE 4.1 ============
  {
    id: 's41-ex1',
    serieId: 's41',
    numberLabel: 'Exercice 1',
    title: 'Polarisation par deux alimentations E = E₁ = 20 V',
    topic: 'Point de repos · NPN',
    given: ['Transistor Si (V_BE = 0,7 V)', 'E = E₁ = 20 V', 'β = 100', 'I_C0 = 20 mA', 'V_CE0 = 5 V'],
    questions: [
      'Indiquer le type de transistor et le sens des courants/tensions.',
      'Calculer R₁ et R_C.',
    ],
    steps: [
      {
        title: '1. Identification',
        lines: ['La flèche sur l’émetteur est sortante → transistor NPN. I_B entre par B, I_C entre par C, I_E sort par E (I_E = I_C + I_B).'],
      },
      {
        title: '2. Calcul de R_C et R₁',
        formula: 'R_C = (E − V_CE0)/I_C0 = (20 − 5)/0,02 = 750 Ω   |   I_B0 = 20 mA / 100 = 0,2 mA',
        result: 'R₁ = (E₁ − V_BE)/I_B0 = (20 − 0,7)/0,0002 = 96,5 kΩ',
      },
    ],
    finalAnswer: 'NPN · R_C = 750 Ω · R₁ = 96,5 kΩ',
  },
  {
    id: 's41-ex2',
    serieId: 's41',
    numberLabel: 'Exercice 2',
    title: 'Comparaison de stabilité de trois montages de polarisation',
    topic: 'Stabilité vs β · Saturation',
    given: ['V_CC = 15 V', 'V_BE = 0,7 V', 'R_C = 1 kΩ', 'R_B = 220 kΩ', 'R_E = 110 Ω'],
    questions: [
      'Calculer I_C pour β = 100 puis β = 300 pour les montages (a), (b) et (c).',
      'Quel montage est le moins sensible aux variations de β ?',
    ],
    dataTable: {
      headers: ['Montage', 'I_C (β = 100)', 'I_C (β = 300)', 'État à β = 300'],
      rows: [
        ['(a) Base fixe', '6,50 mA', '15,0 mA (sat.)', 'Saturé (βI_B = 19,5 mA > V_CC/R_C)'],
        ['(b) Contre-réaction C-B', '4,45 mA', '8,23 mA', 'Zone active (le plus stable)'],
        ['(c) Résistance R_E', '6,19 mA', '13,51 mA (sat.)', 'Saturé (βI_B = 16,95 mA > I_Csat)'],
      ],
    },
    steps: [
      {
        title: 'Formules utilisées',
        lines: [
          '(a) I_B = (V_CC − V_BE) / R_B = 65 µA.',
          '(b) I_B = (V_CC − V_BE) / [R_B + (β+1)·R_C].',
          '(c) I_B = (V_CC − V_BE) / [R_B + (β+1)·R_E], avec I_Csat = 15 / 1,11 = 13,51 mA.',
        ],
      },
    ],
    finalAnswer: 'Le montage (b) (contre-réaction collecteur) est le moins sensible aux variations de β.',
  },
  {
    id: 's41-ex3',
    serieId: 's41',
    numberLabel: 'Exercice 3',
    title: 'Polarisation par pont sans négliger I_B0',
    topic: 'Pont de base · DCS',
    given: ['V_CC = 8 V', 'I_B0 = 2 mA', 'V_CE0 = 4,8 V', 'I_C0 = 200 mA', 'V_BE0 = 0,65 V', 'I_P = 13 mA'],
    questions: [
      'Calculer R_C et écrire la droite de charge statique.',
      'Calculer R₁ et R₂ sans négliger I_B0.',
    ],
    steps: [
      {
        title: '1. Résistance R_C et DCS',
        formula: 'R_C = (8 − 4,8) / 0,2 = 16 Ω   |   DCS : I_C = −V_CE/16 + 0,5 [A]',
      },
      {
        title: '2. Pont de base (R₂ parcourue par I_P, R₁ par I_P + I_B0)',
        formula: 'R₂ = V_BE0 / I_P = 0,65 / 0,013 = 50 Ω',
        result: 'R₁ = (V_CC − V_BE0) / (I_P + I_B0) = 7,35 / 0,015 = 490 Ω',
      },
    ],
    finalAnswer: 'R_C = 16 Ω · R₂ = 50 Ω · R₁ = 490 Ω',
  },
  {
    id: 's41-ex4',
    serieId: 's41',
    numberLabel: 'Exercice 4',
    title: 'Stabilisation par pont de base et résistance d’émetteur',
    topic: 'Thévenin · Stabilité',
    given: ['V_CC = 15 V', 'V_BE = 0,7 V', 'R_B1 = 6,8 kΩ', 'R_B2 = 2,2 kΩ', 'R_C = 3 kΩ', 'R_E = 2 kΩ'],
    questions: [
      'Calculer E_th et R_th vus de la base.',
      'Calculer I_C pour β = 100 et β = 300. Conclure.',
    ],
    steps: [
      {
        title: '1. Équivalent de Thévenin de la base',
        formula: 'E_th = 15 × 2,2/(6,8 + 2,2) ≈ 3,667 V   |   R_th = 6,8 // 2,2 ≈ 1,662 kΩ',
      },
      {
        title: '2. Calcul de I_C',
        formula: 'I_C = β · (E_th − V_BE) / [R_th + (β+1)·R_E]',
        result: 'β = 100 ⇒ I_C ≈ 1,457 mA   |   β = 300 ⇒ I_C ≈ 1,474 mA (+1,2 % seulement !)',
      },
    ],
    finalAnswer: 'E_th ≈ 3,67 V · R_th ≈ 1,66 kΩ · I_C quasi indépendant de β',
  },
  {
    id: 's41-ex5',
    serieId: 's41',
    numberLabel: 'Exercice 5',
    title: 'Droite d’attaque et point de fonctionnement d’entrée',
    topic: 'Droite d’attaque',
    given: ['V_CC = 9 V', 'R₂ = 9 kΩ', 'Points d’entrée : A(0 mA ; 0,6 V) et B(1 mA ; 0,8 V)', 'R₁ = 1 kΩ'],
    questions: [
      'Établir l’équation de la caractéristique d’entrée.',
      'Établir la droite d’attaque V_BE(I_B) en fonction de R₁.',
      'Calculer V_BE1 et I_B1 pour R₁ = 1 kΩ.',
    ],
    steps: [
      {
        title: '1. Caractéristique d’entrée',
        formula: 'V_BE = 0,6 + 0,2 · I_B   (I_B en mA)',
      },
      {
        title: '2. Droite d’attaque (R₁ en kΩ, I_B en mA)',
        formula: 'E_th = 81/(R₁+9)   |   R_th = 9R₁/(R₁+9)   ⇒   V_BE = 81/(R₁+9) − [9R₁/(R₁+9)]·I_B',
      },
      {
        title: '3. Intersection pour R₁ = 1 kΩ',
        formula: 'E_th = 8,1 V, R_th = 0,9 kΩ  ⇒  0,6 + 0,2·I_B = 8,1 − 0,9·I_B',
        result: 'I_B1 = 7,5 / 1,1 ≈ 6,818 mA   |   V_BE1 = 0,6 + 0,2×6,818 ≈ 1,964 V',
      },
    ],
    finalAnswer: 'I_B1 ≈ 6,82 mA · V_BE1 ≈ 1,96 V',
  },

  // ============ SÉRIE 4.2 ============
  {
    id: 's42-ex1',
    serieId: 's42',
    numberLabel: 'Exercice 1',
    title: 'Émetteur commun en tenant compte de h₂₂⁻¹ = 10 kΩ',
    topic: 'EC · Paramètre h₂₂',
    schematicId: 'bjt-ec',
    given: ['R_C = 1,5 kΩ', 'R_E = 0,5 kΩ', 'V_CC = 12 V', 'β = 100', 'V_BE = 0,6 V', 'h₁₁ = 1 kΩ', 'h₁₂ = 0', 'h₂₂⁻¹ = 10 kΩ', 'R_p ≫ h₁₁'],
    questions: [
      'Statique : déterminer le point de repos au milieu de la DCS.',
      'Dynamique : identifier le montage, calculer A_i = i_s/i_e, R_e et R_s.',
    ],
    steps: [
      {
        title: '1. Régime statique (milieu de DCS)',
        formula: 'I_Csat = V_CC/(R_C + R_E) = 12/2 = 6 mA',
        result: 'V_CE0 = 6 V · I_C0 = 3 mA · I_B0 = 30 µA',
      },
      {
        title: '2. Régime dynamique (EC, R_E découplée par C_E)',
        lines: ['h₂₂⁻¹ = 10 kΩ est en parallèle avec R_C = 1,5 kΩ.'],
        formula: 'R_s = R_C // h₂₂⁻¹ = (1,5×10)/11,5 ≈ 1,304 kΩ   |   R_e = R_p // h₁₁ ≈ h₁₁ = 1 kΩ',
        result: 'A_i = i_s/i_e ≈ β · h₂₂⁻¹/(h₂₂⁻¹ + R_C) = 100 × 10/11,5 ≈ 87',
      },
    ],
    finalAnswer: 'Q(6 V ; 3 mA) · A_i ≈ 87 · R_e ≈ 1 kΩ · R_s ≈ 1,304 kΩ',
  },
  {
    id: 's42-ex2',
    serieId: 's42',
    numberLabel: 'Exercice 2',
    title: 'Amplificateur en Collecteur Commun (suiveur)',
    topic: 'Collecteur Commun',
    given: ['V_CC = 15 V', 'V_BE = 0,6 V', 'β = 300', 'Point voulu : V_CE0 = 6 V, I_C0 = 3 mA'],
    questions: [
      'Statique : calculer R_E et R_B.',
      'Dynamique : exprimer littéralement A_v, R_e et R_s.',
    ],
    steps: [
      {
        title: '1. Régime statique',
        formula: 'V_E = V_CC − V_CE0 = 9 V   |   R_E = V_E/I_E ≈ 9/0,003 = 3 kΩ (2,99 kΩ exact)',
        result: 'I_B0 = 3/300 = 10 µA   ⇒   R_B = (15 − 9 − 0,6) / 10⁻⁵ = 540 kΩ',
      },
      {
        title: '2. Régime dynamique (avec R = R_E // R_L et R₃ = R_g // R_B)',
        formula: 'A_v = R(β+1) / [h₁₁ + R(β+1)]   (≈ 1)',
        result: 'R_e = R_B // [h₁₁ + R(β+1)]   |   R_s = 1 / [1/R_E + (β+1)/(h₁₁ + R₃)]',
      },
    ],
    finalAnswer: 'R_E ≈ 3 kΩ · R_B = 540 kΩ · A_v ≈ 1',
  },
  {
    id: 's42-ex3',
    serieId: 's42',
    numberLabel: 'Exercice 3',
    title: 'Base Commune — Thévenin, Norton et R_s',
    topic: 'Base Commune · Thévenin/Norton',
    schematicId: 'bjt-bc',
    given: ['R_C = 2,5 kΩ', 'R_E = 1,5 kΩ', 'V_CC = 12 V', 'β = 100', 'V_BE = 0,6 V', 'R₁ = 2 kΩ (masse)', 'R₂ = 6 kΩ (+V_CC)', 'h₁₁ = 1 kΩ'],
    questions: [
      'Statique : déterminer Q(V_CE0, I_C0, I_B0).',
      'Dynamique : calculer R_e, R_s, E_T(V_e), N(V_e) et vérifier R_s = E_T/N.',
    ],
    steps: [
      {
        title: '1. Régime statique (attention : R₂ en haut, R₁ en bas)',
        formula: 'E_th = 12×2/8 = 3 V   |   R_th = 2 // 6 = 1,5 kΩ   |   I_B0 = (3−0,6)/(1,5 + 101×1,5) ≈ 15,69 µA',
        result: 'I_C0 ≈ 1,569 mA · I_E0 ≈ 1,584 mA · V_CE0 = 12 − 2,5(1,569) − 1,5(1,584) ≈ 5,70 V',
      },
      {
        title: '2. Régime dynamique (Base à la masse via C₁)',
        formula: 'R_e = R_E // [h₁₁/(β+1)] = 1500 // 9,90 ≈ 9,84 Ω   |   R_s = R_C = 2,5 kΩ',
        result: 'E_T = (β·R_C/h₁₁)·V_e = 250·V_e   |   N = (β/h₁₁)·V_e = 0,1·V_e [A]   ⇒   R_s = E_T/N = 2,5 kΩ ✓',
      },
    ],
    finalAnswer: 'Q(5,70 V ; 1,57 mA) · R_e ≈ 9,84 Ω · R_s = 2,5 kΩ',
  },
];
