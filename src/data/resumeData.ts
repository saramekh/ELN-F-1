import { ResumeChapter } from '../types';

export const RESUME_CHAPTERS: ResumeChapter[] = [
  {
    id: 'ch0-theoremes',
    number: '00',
    title: 'Théorèmes fondamentaux en régime continu',
    subtitle: 'Thévenin, Norton, Superposition et transfert maximal de puissance',
    sourceLabel: 'Rappels · Base de la Série 1 et des examens',
    sections: [
      {
        title: 'Théorème de Thévenin',
        body: [
          'Tout réseau linéaire actif vu de deux bornes A et B peut être remplacé par une source de tension idéale E_th en série avec une résistance équivalente R_th.',
        ],
        formulas: [
          {
            label: 'Tension de Thévenin (à vide)',
            expression: 'E_th = V_A − V_B   (charge débranchée)',
          },
          {
            label: 'Résistance de Thévenin',
            expression: 'R_th = R_AB   (sources de tension → court-circuit ; sources de courant → circuit ouvert)',
          },
          {
            label: 'Courant dans la charge R_L',
            expression: 'I_L = E_th / (R_th + R_L)',
          },
        ],
      },
      {
        title: 'Théorème de Norton & équivalence',
        body: [
          'Tout dipôle linéaire actif est aussi équivalent à une source de courant idéale I_N en parallèle avec une résistance R_N = R_th.',
        ],
        formulas: [
          {
            label: 'Courant de court-circuit',
            expression: 'I_N = I_cc(A → B) = E_th / R_th',
          },
          {
            label: 'Diviseur de courant vers R_L',
            expression: 'I_L = I_N · R_N / (R_N + R_L)',
          },
          {
            label: 'Puissance maximale transférée',
            expression: 'P_max = E_th² / (4 · R_th)   atteinte pour R_L = R_th',
          },
        ],
      },
      {
        title: 'Théorème de superposition & règles pièges',
        bullets: [
          'Désactiver toutes les sources indépendantes sauf une, calculer la grandeur recherchée, puis additionner algébriquement les contributions.',
          'Une source liée (dépendante, ex. E′ = K₀·I) ne doit JAMAIS être désactivée.',
          'Une résistance en série avec une source idéale de courant n’influence pas le courant injecté ni R_th.',
          'Une résistance en parallèle avec une source idéale de tension n’influence pas la tension du nœud ni R_th.',
        ],
        tip: 'Dans la notation du cours de Prof. Debyeche : un cercle simple avec une flèche représente une source de tension E (en V), tandis qu’un double cercle avec une flèche représente une source de courant N ou η (en mA).',
      },
    ],
  },
  {
    id: 'ch1-semiconducteurs',
    number: '01',
    title: 'Semi-conducteurs et dopage',
    subtitle: 'Structure atomique, bandes d’énergie, conduction intrinsèque et extrinsèque',
    sourceLabel: 'Chapitre 2 · Partie 1 (7 pages)',
    sections: [
      {
        title: 'Structure atomique et bandes d’énergie',
        body: [
          'Le silicium (Si, Z = 14) et le germanium (Ge, Z = 32) possèdent 4 électrons de valence : ce sont des atomes tétravalents liés en cristal par des liaisons covalentes.',
          'Dans un cristal, les niveaux discrets s’élargissent en bandes d’énergie : la bande de valence (BV), la bande de conduction (BC) et la bande interdite ou gap (Eg).',
        ],
        diagramId: 'bands',
        table: {
          headers: ['Matériau', 'Gap E_g', 'Conduction à T ambiante'],
          rows: [
            ['Isolant (ex. mica)', 'Très large (plusieurs eV)', 'Nulle ou quasi nulle'],
            ['Semi-conducteur (Si, Ge)', 'Faible (≈ 1 eV)', 'Faible, croît avec la température'],
            ['Conducteur (métaux)', 'Nul (chevauchement BC/BV)', 'Très facile dès 25 °C'],
          ],
        },
      },
      {
        title: 'Conduction intrinsèque et dopage (extrinsèque)',
        bullets: [
          'À T = 0 K : la BC est vide → un cristal de silicium pur se comporte comme un isolant parfait.',
          'À T > 0 K : l’agitation thermique rompt des liaisons covalentes et crée des paires électron-trou. Le courant total résulte des électrons libres (BC) et des trous (BV).',
          'Dopage de type N (négatif) : impuretés pentavalentes / donneurs (Phosphore, Arsenic, Antimoine). Porteurs majoritaires : électrons. Ions fixes : positifs (+).',
          'Dopage de type P (positif) : impuretés trivalentes / accepteurs (Aluminium, Bore). Porteurs majoritaires : trous. Ions fixes : négatifs (−).',
        ],
      },
    ],
  },
  {
    id: 'ch2-jonction-pn',
    number: '02',
    title: 'Jonction PN et modèles de la diode',
    subtitle: 'Barrière de potentiel, équation de Shockley, résistance dynamique et schémas équivalents',
    sourceLabel: 'Chapitre 3 · Jonction PN (7 pages)',
    sections: [
      {
        title: 'Jonction PN non polarisée',
        body: [
          'La mise en contact d’une région P et d’une région N provoque une diffusion des porteurs majoritaires (trous de P→N, électrons de N→P), laissant apparaître une zone de charge d’espace (ZCE) ou zone de déplétion vide de porteurs libres.',
          'Un champ électrostatique interne E_i (dirigé de N vers P) s’oppose à la diffusion et crée une barrière de potentiel V₀.',
        ],
        diagramId: 'pn-junction',
        formulas: [
          {
            label: 'Barrière de potentiel à 25 °C',
            expression: 'V₀ ≈ 0,6 V (Si)   |   V₀ ≈ 0,4 V (Ge)',
          },
          {
            label: 'Courant de diffusion / saturation',
            expression: 'I_diff = I₀ · exp(−eV₀ / kT) = |I_S|',
            note: 'k = 1,38×10⁻²³ J/K · e = 1,6×10⁻¹⁹ C · T en Kelvin',
          },
        ],
      },
      {
        title: 'Polarisation directe, inverse et résistance dynamique',
        formulas: [
          {
            label: 'Caractéristique I_d(V) (Shockley)',
            expression: 'I_d = I_S · [ exp(eV / kT) − 1 ]',
            note: 'Directe (V_P > V_N) : barrière abaissée à V₀ − V, I_d croît exponentiellement. Inverse (V_P < V_N) : barrière augmentée à V₀ + V, I ≈ −I_S.',
          },
          {
            label: 'Résistance dynamique directe (à T = 27 °C)',
            expression: 'r_d = 1 / (α·I) = 25 mV / I = 25 / I(mA)  [Ω]',
            note: 'Avec α = e / (kT) ≈ 40 V⁻¹. Exemple : pour I = 1 mA, r_d = 25 Ω. En inverse : r_i = ∞ (circuit ouvert).',
          },
        ],
      },
      {
        title: 'Les trois modèles équivalents en polarisation directe',
        table: {
          headers: ['Modèle', 'Condition de conduction', 'Schéma équivalent (passant)', 'Bloquée'],
          rows: [
            ['Diode idéale', 'I > 0 (V₀ = 0, r_d = 0)', 'Interrupteur fermé (court-circuit, V_d = 0)', 'Circuit ouvert (I = 0)'],
            ['1re approximation', 'V > V₀ (seuil seul)', 'Source f.c.é.m. V₀ en série', 'Circuit ouvert (I = 0)'],
            ['2e approximation', 'V > V₀ (seuil + pente)', 'Source V₀ en série avec r_d = ΔV / ΔI', 'Circuit ouvert (I = 0)'],
          ],
        },
      },
    ],
  },
  {
    id: 'ch3-zener',
    number: '03',
    title: 'Diode Zener et diodes spéciales',
    subtitle: 'Régulation en polarisation inverse, puissance maximale, LED, photodiode et varactor',
    sourceLabel: 'Chapitre 3 · Diode Zener (3 pages)',
    sections: [
      {
        title: 'Principe et modèles de la diode Zener',
        body: [
          'En sens direct, la diode Zener se comporte comme une diode normale. Son intérêt réside en polarisation inverse où l’effet d’avalanche (claquage Zener) est maîtrisé : dès que la tension inverse dépasse V_Z0, la tension V_Z reste pratiquement constante.',
        ],
        diagramId: 'zener-reg',
        formulas: [
          {
            label: 'Puissance dissipée & courant maximal',
            expression: 'P_Z = V_Z · I_Z ≤ P_Zmax   ⇒   I_Zmax = P_Zmax / V_Z0',
          },
          {
            label: 'Résistance interne (2e approximation)',
            expression: 'r_Z = ΔV_Z / ΔI_Z   et   U_Z = V_Z0 + r_Z · I_Z',
            note: '1re approximation : r_Z = 0, donc U_Z = V_Z0 constante. 2e approximation : source V_Z0 en série avec r_Z.',
          },
        ],
      },
      {
        title: 'Autres diodes (LED, Photodiode, DCV / Varactor)',
        table: {
          headers: ['Composant', 'Polarisation d’usage', 'Principe et application'],
          rows: [
            ['LED', 'Directe', 'Recombinaison électron-trou émettant de la lumière (visible ou IR). Visualisation, alarmes.'],
            ['Photodiode', 'Inverse', 'Courant inverse créé et proportionnel à l’éclairement. Détecteur de lumière.'],
            ['DCV / Varactor', 'Inverse', 'Capacité de transition variable : C_t = λ · |V_D|^(−1/2). Accord électronique de fréquence.'],
          ],
        },
      },
    ],
  },
  {
    id: 'ch4-applications-diodes',
    number: '04',
    title: 'Applications de la diode',
    subtitle: 'Redressement simple/double alternance, filtrage capacitif, stabilisation et écrêtage',
    sourceLabel: 'Chapitre 3 · Applications (9 pages)',
    sections: [
      {
        title: 'Redressement et grandeurs caractéristiques',
        diagramId: 'rectifier-waves',
        formulas: [
          {
            label: 'Définitions générales (période T)',
            expression: 'S_moy = (1/T) ∫₀ᵀ S(t) dt   |   S_eff² = (1/T) ∫₀ᵀ S²(t) dt',
          },
          {
            label: 'Facteur de forme & taux d’ondulation',
            expression: 'F = S_eff / S_moy   |   τ = √(F² − 1)',
          },
        ],
        table: {
          headers: ['Signal', 'Période', 'V_moy', 'V_eff', 'F', 'τ'],
          rows: [
            ['Sinusoïdal pur', 'T', '0', 'V_M / √2', '∞', '—'],
            ['Simple alternance', 'T', 'V_M / π', 'V_M / 2', 'π/2 ≈ 1,57', '≈ 1,21'],
            ['Double alternance (Graetz)', 'T / 2', '2V_M / π', 'V_M / √2', 'π/(2√2) ≈ 1,11', '≈ 0,48'],
            ['Double (point milieu)', 'T / 2', 'V_M / π (sur u/2)', 'V_M / (2√2)', '≈ 1,11', '≈ 0,48'],
          ],
        },
      },
      {
        title: 'Pont de Graetz',
        body: [
          'Alternance positive (u > 0) : D₄ et D₃ conduisent, D₁ et D₂ bloquées → U_R = u.',
          'Alternance négative (u < 0) : D₂ et D₁ conduisent, D₄ et D₃ bloquées → U_R = −u.',
        ],
        diagramId: 'graetz',
      },
      {
        title: 'Filtrage, stabilisation et écrêtage',
        bullets: [
          'Filtrage par condensateur C : C se charge jusqu’à U_M puis se décharge dans R entre U_M et U_m. Ondulation : τ = ΔU_C / U_Cmoy = (U_M − U_m) / U_Cmoy.',
          'Stabilisation par Zener : pour u > U_Z (sans charge), u_S = U_Z ; pour u < U_Z, u_S = u.',
          'Écrêteur (limiteur) simple alternance (+E) : tant que u_e < E, D bloquée → u_S = u_e ; dès que u_e > E, D passante → u_S = E.',
          'Écrêteur double alternance (E₁, E₂) : bloque le signal dans la plage [−E₂ ; +E₁].',
        ],
      },
    ],
  },
  {
    id: 'ch5-bjt-statique',
    number: '05',
    title: 'Transistor bipolaire en régime statique',
    subtitle: 'Effet transistor, réseaux de caractéristiques, droite de charge et polarisation',
    sourceLabel: 'Chapitre 4 · Partie 1 (12 pages)',
    sections: [
      {
        title: 'Description et effet transistor',
        body: [
          'Le transistor bipolaire (NPN ou PNP) est constitué de trois couches (Émetteur, Base mince et peu dopée, Collecteur) formant deux jonctions en opposition. En fonctionnement normal (zone active) : la jonction B-E est polarisée en directe et la jonction C-B en inverse.',
          'La flèche sur l’émetteur est sortante pour un NPN et rentrante pour un PNP.',
        ],
        formulas: [
          {
            label: 'Relations fondamentales des courants',
            expression: 'I_E = I_C + I_B   |   I_C = I_CB0 − α·I_E   (α ≈ 1)',
          },
          {
            label: 'En émetteur commun (EC)',
            expression: 'I_C = I_CE0 + β·I_B   avec   β = α/(1−α)   et   I_CE0 = I_CB0/(1−α)',
            note: 'En négligeant le courant de fuite I_CE0 (quelques µA) : I_C ≈ β·I_B et I_E = (β+1)·I_B.',
          },
          {
            label: 'Loi des tensions',
            expression: 'V_CE + V_BC = V_BE',
          },
        ],
      },
      {
        title: 'Droite de charge statique (DCS) & régimes de fonctionnement',
        diagramId: 'dcs-bjt',
        formulas: [
          {
            label: 'Droite d’attaque (entrée)',
            expression: 'V_BE = V_BB − R_B · I_B',
          },
          {
            label: 'Droite de charge statique (sortie)',
            expression: 'I_C = −V_CE / R_C + V_CC / R_C',
            note: 'Avec résistance d’émetteur R_E et I_C ≈ I_E : I_C ≈ (V_CC − V_CE) / (R_C + R_E).',
          },
        ],
        table: {
          headers: ['Zone', 'Conditions', 'État équivalent'],
          rows: [
            ['Blocage', 'I_B = 0, V_BE < V_BE0, V_CE ≈ V_CC', 'Interrupteur ouvert (I_C ≈ 0)'],
            ['Zone active', 'Entre blocage et saturation, I_C = β·I_B', 'Amplificateur linéaire'],
            ['Saturation', 'I_C = I_Csat ≈ V_CC/R_C, I_B ≥ I_Csat/β', 'Interrupteur fermé (V_CEsat ≈ 0,1 V)'],
          ],
        },
      },
      {
        title: 'Formules de polarisation courantes',
        bullets: [
          'Polarisation par pont sous V_CC (sans R_E) : R_C = (V_CC − V_CE0)/I_C0 ; R₂ = V_BE0/I_P ; R₁ = (V_CC − V_BE0)/(I_P + I_B0).',
          'Polarisation par pont avec R_E (Thévenin vu de la base) : E_th = V_CC · R₂/(R₁+R₂), R_th = R₁ // R₂, I_B = (E_th − V_BE)/(R_th + (β+1)R_E). Excellente stabilité vis-à-vis de β.',
          'Résistance de base entre B et V_CC : très sensible aux variations de β (risque de saturation).',
          'Contre-réaction collecteur (R_B entre B et C) : I_B = (V_CC − V_BE)/(R_B + (β+1)R_C), stabilise mieux I_C.',
        ],
      },
    ],
  },
  {
    id: 'ch6-bjt-dynamique',
    number: '06',
    title: 'Transistor bipolaire en régime dynamique',
    subtitle: 'Paramètres hybrides h_ij, schémas équivalents et comparaison EC / CC / BC',
    sourceLabel: 'Chapitre 4 · Régime dynamique, Parties 1 & 2 (18 pages)',
    sections: [
      {
        title: 'Quadripôle hybride (petits signaux basses/moyennes fréquences)',
        body: [
          'En régime dynamique, les condensateurs de couplage (C₁, C₂) et de découplage (C_E, si 1/(C_Eω) ≪ R_E) se comportent comme des courts-circuits, et la source continue +V_CC est reliée à la masse.',
        ],
        diagramId: 'bjt-hybrid',
        formulas: [
          {
            label: 'Équations du quadripôle hybride',
            expression: 'v_be = h₁₁·i_b + h₁₂·v_ce   |   i_c = h₂₁·i_b + h₂₂·v_ce',
          },
          {
            label: 'Signification des paramètres (au point de repos Q)',
            expression: 'h₁₁ = (∂v_be/∂i_b)_Q [Ω] · h₂₁ = β · h₁₂ ≈ 0 · h₂₂ = (∂i_c/∂v_ce)_Q [S]',
          },
        ],
      },
      {
        title: 'Tableau récapitulatif des trois montages amplificateurs (section 4.4 du cours)',
        table: {
          caption: 'Valeurs typiques (ex. h₁₁ = 1 kΩ, β = 100, R_C = R_E = R_L = 1 kΩ, R_p ≫ h₁₁)',
          headers: ['Grandeur', 'Émetteur Commun (EC)', 'Collecteur Commun (CC)', 'Base Commune (BC)'],
          rows: [
            ['Entrée / Sortie', 'Base → Collecteur (E masse)', 'Base → Émetteur (C masse)', 'Émetteur → Collecteur (B masse)'],
            ['Gain en tension A_v', '−β·R_C / h₁₁   (|A_v| ≈ 10²)', 'R(β+1) / [h₁₁+R(β+1)]   (≈ 1)', '+β·R / h₁₁   (≈ 50)'],
            ['Déphasage (v_s vs v_e)', 'En opposition de phase (180°)', 'En phase (0°)', 'En phase (0°)'],
            ['Gain en courant A_i', 'β·R_p / (R_p+h₁₁)   (≈ 10²)', '−R_B·R_E(β+1)/[(R_E+R_L)(h₁₁+R_B+R(β+1))] (≈ 25)', '≈ −0,5 (≤ 1)'],
            ['Résistance d’entrée R_e', 'R_p // h₁₁   (moyenne ≈ 1 kΩ)', 'R_B // [h₁₁+R(β+1)]   (grande ≈ 25,4 kΩ)', 'h₁₁ / [h₁₁/R_E + β + 1]   (faible ≈ 10 Ω)'],
            ['Résistance de sortie R_s', 'R_C (ou R_C // h₂₂⁻¹)   (≈ 1 kΩ)', '1 / [1/R_E + (β+1)/(h₁₁+R₃)]   (faible ≈ 10 Ω)', 'R_C   (≈ 1 kΩ)'],
            ['Rôle principal', 'Amplificateur de puissance', 'Adaptateur d’impédance / suiveur', 'Générateur de courant (HF)'],
          ],
        },
        tip: 'Pour CC : R = R_E // R_L et R₃ = R_g // R_B. Pour BC : R = R_C // R_L. Lorsque h₂₂⁻¹ est fini en EC, remplacer R_C par R_C // h₂₂⁻¹.',
      },
    ],
  },
];
