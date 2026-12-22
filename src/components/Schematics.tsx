import React from 'react';

interface SchematicProps {
  id: string;
  compact?: boolean;
}

/**
 * Reusable textbook-grade vector SVG schematics matching the ELNF-1 course PDFs.
 */
export function SchematicDiagram({ id, compact = false }: SchematicProps) {
  const wrapClass = compact
    ? 'w-full max-w-[420px] mx-auto'
    : 'w-full max-w-[520px] mx-auto';

  const renderSvg = () => {
    switch (id) {
      case 'bands':
        return (
          <svg viewBox="0 0 540 210" className="w-full h-auto" role="img" aria-label="Diagrammes de bandes d'énergie : Isolant, Semi-conducteur et Conducteur">
            <rect x="0" y="0" width="540" height="210" fill="#ffffff" />
            {/* Isolant */}
            <g transform="translate(20, 22)">
              <text x="70" y="0" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold">Isolant (ex. mica)</text>
              <line x1="12" y1="18" x2="12" y2="162" stroke="#334155" strokeWidth="1.5" />
              <polygon points="12,12 8,21 16,21" fill="#334155" />
              <rect x="24" y="24" width="96" height="32" fill="#f1f5f9" stroke="#334155" strokeWidth="1.5" />
              <text x="72" y="44" textAnchor="middle" className="fill-slate-700 text-[11px]">BC (vide)</text>
              <line x1="72" y1="60" x2="72" y2="120" stroke="#dc2626" strokeWidth="1.5" markerStart="url(#arr-r)" markerEnd="url(#arr-r)" />
              <text x="78" y="94" className="fill-red-700 text-[10px] font-mono">Eg grand</text>
              <rect x="24" y="124" width="96" height="32" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
              <text x="72" y="144" textAnchor="middle" className="fill-slate-900 text-[11px] font-medium">BV (pleine)</text>
            </g>
            {/* Semi-conducteur */}
            <g transform="translate(200, 22)">
              <text x="70" y="0" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold">Semi-conducteur (Si, Ge)</text>
              <line x1="12" y1="18" x2="12" y2="162" stroke="#334155" strokeWidth="1.5" />
              <polygon points="12,12 8,21 16,21" fill="#334155" />
              <rect x="24" y="54" width="96" height="34" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
              <text x="72" y="75" textAnchor="middle" className="fill-sky-900 text-[11px]">BC (vide à 0 K)</text>
              <line x1="72" y1="91" x2="72" y2="119" stroke="#0369a1" strokeWidth="1.5" markerStart="url(#arr-b)" markerEnd="url(#arr-b)" />
              <text x="78" y="109" className="fill-sky-800 text-[10px] font-mono">Eg ≈ 1 eV</text>
              <rect x="24" y="122" width="96" height="34" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
              <text x="72" y="143" textAnchor="middle" className="fill-slate-900 text-[11px] font-medium">BV (pleine)</text>
            </g>
            {/* Conducteur */}
            <g transform="translate(380, 22)">
              <text x="70" y="0" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold">Conducteur (métaux)</text>
              <line x1="12" y1="18" x2="12" y2="162" stroke="#334155" strokeWidth="1.5" />
              <polygon points="12,12 8,21 16,21" fill="#334155" />
              <rect x="24" y="52" width="96" height="58" fill="#dcfce7" stroke="#059669" strokeWidth="1.5" fillOpacity="0.6" />
              <rect x="24" y="88" width="96" height="58" fill="#bbf7d0" stroke="#059669" strokeWidth="1.5" fillOpacity="0.65" />
              <text x="72" y="74" textAnchor="middle" className="fill-emerald-900 text-[11px]">BC</text>
              <text x="72" y="103" textAnchor="middle" className="fill-emerald-950 text-[10px] font-medium">Chevauchement</text>
              <text x="72" y="130" textAnchor="middle" className="fill-emerald-900 text-[11px]">BV</text>
            </g>
            <defs>
              <marker id="arr-r" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
              </marker>
              <marker id="arr-b" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0369a1" />
              </marker>
            </defs>
          </svg>
        );

      case 'pn-junction':
        return (
          <svg viewBox="0 0 500 185" className="w-full h-auto" role="img" aria-label="Jonction PN non polarisée avec zone de charge d'espace et champ interne">
            <rect x="0" y="0" width="500" height="185" fill="#ffffff" />
            <rect x="45" y="34" width="160" height="90" fill="#fee2e2" stroke="#0f172a" strokeWidth="1.6" />
            <rect x="205" y="34" width="90" height="90" fill="#f1f5f9" stroke="#0f172a" strokeWidth="1.6" strokeDasharray="4 3" />
            <rect x="295" y="34" width="160" height="90" fill="#e0f2fe" stroke="#0f172a" strokeWidth="1.6" />
            <text x="115" y="56" textAnchor="middle" className="fill-red-900 text-[13px] font-bold">Zone P</text>
            <text x="115" y="78" textAnchor="middle" className="fill-red-800 text-[10.5px]">Trous majoritaires</text>
            <text x="115" y="95" textAnchor="middle" className="fill-red-700 text-[10px]">e⁻ minoritaires</text>
            <text x="115" y="112" textAnchor="middle" className="fill-slate-700 text-[10px]">Ions négatifs (A⁻)</text>
            <text x="385" y="56" textAnchor="middle" className="fill-sky-900 text-[13px] font-bold">Zone N</text>
            <text x="385" y="78" textAnchor="middle" className="fill-sky-800 text-[10.5px]">e⁻ majoritaires</text>
            <text x="385" y="95" textAnchor="middle" className="fill-sky-700 text-[10px]">Trous minoritaires</text>
            <text x="385" y="112" textAnchor="middle" className="fill-slate-700 text-[10px]">Ions positifs (D⁺)</text>
            {/* Ions inside ZCE */}
            {[-1, 0, 1].map((i) => (
              <g key={i}>
                <circle cx="228" cy={79 + i * 24} r="8" fill="#ffffff" stroke="#dc2626" strokeWidth="1.3" />
                <text x="228" y={83 + i * 24} textAnchor="middle" className="fill-red-700 text-[12px] font-bold">−</text>
                <circle cx="272" cy={79 + i * 24} r="8" fill="#ffffff" stroke="#0369a1" strokeWidth="1.3" />
                <text x="272" y={83 + i * 24} textAnchor="middle" className="fill-sky-700 text-[11px] font-bold">+</text>
              </g>
            ))}
            {/* Champ interne Ei */}
            <line x1="286" y1="146" x2="214" y2="146" stroke="#0f172a" strokeWidth="2" />
            <polygon points="208,146 218,141 218,151" fill="#0f172a" />
            <text x="250" y="164" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">Ei (N → P) · V₀ ≈ 0,6 V (Si) / 0,4 V (Ge)</text>
            <text x="250" y="22" textAnchor="middle" className="fill-slate-600 text-[11px]">Zone de Charge d&apos;Espace (ZCE / Déplétion)</text>
          </svg>
        );

      case 'graetz':
        return (
          <svg viewBox="0 0 460 190" className="w-full h-auto" role="img" aria-label="Pont de Graetz à quatre diodes">
            <rect x="0" y="0" width="460" height="190" fill="#ffffff" />
            {/* AC source */}
            <circle cx="65" cy="95" r="22" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
            <path d="M53 95 Q59 83 65 95 T77 95" fill="none" stroke="#0369a1" strokeWidth="1.8" />
            <text x="30" y="99" className="fill-slate-900 text-[12px] font-mono">u</text>
            {/* Leads to bridge */}
            <polyline points="65,73 65,30 220,30" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <polyline points="65,117 65,160 220,160" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            {/* Diamond */}
            <polygon points="220,30 285,95 220,160 155,95" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            {/* Diode D1 (top-left, pointing to top-right) */}
            <g transform="translate(187, 62) rotate(-45)">
              <polygon points="-8,-8 8,0 -8,8" fill="#0369a1" stroke="#0f172a" strokeWidth="1.2" />
              <line x1="8" y1="-9" x2="8" y2="9" stroke="#0f172a" strokeWidth="2" />
            </g>
            <text x="155" y="54" className="fill-slate-800 text-[11px] font-mono">D₁</text>
            {/* Diode D4 (top-right, pointing bottom-right) */}
            <g transform="translate(253, 62) rotate(45)">
              <polygon points="-8,-8 8,0 -8,8" fill="#059669" stroke="#0f172a" strokeWidth="1.2" />
              <line x1="8" y1="-9" x2="8" y2="9" stroke="#0f172a" strokeWidth="2" />
            </g>
            <text x="272" y="54" className="fill-slate-800 text-[11px] font-mono">D₄</text>
            {/* Diode D3 (bottom-left, pointing bottom-right) */}
            <g transform="translate(187, 128) rotate(45)">
              <polygon points="-8,-8 8,0 -8,8" fill="#059669" stroke="#0f172a" strokeWidth="1.2" />
              <line x1="8" y1="-9" x2="8" y2="9" stroke="#0f172a" strokeWidth="2" />
            </g>
            <text x="155" y="142" className="fill-slate-800 text-[11px] font-mono">D₃</text>
            {/* Diode D2 (bottom-right, pointing top-right) */}
            <g transform="translate(253, 128) rotate(-45)">
              <polygon points="-8,-8 8,0 -8,8" fill="#0369a1" stroke="#0f172a" strokeWidth="1.2" />
              <line x1="8" y1="-9" x2="8" y2="9" stroke="#0f172a" strokeWidth="2" />
            </g>
            <text x="272" y="142" className="fill-slate-800 text-[11px] font-mono">D₂</text>
            {/* Load R */}
            <polyline points="285,95 360,95 360,66" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <polyline points="155,95 155,176 360,176 360,124" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="348" y="66" width="24" height="58" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <text x="360" y="99" textAnchor="middle" className="fill-slate-900 text-[12px] font-mono">R</text>
            <line x1="400" y1="126" x2="400" y2="66" stroke="#dc2626" strokeWidth="1.5" />
            <polygon points="400,60 396,69 404,69" fill="#dc2626" />
            <text x="410" y="99" className="fill-red-700 text-[12px] font-mono">U_R</text>
            {/* Nodes */}
            <circle cx="220" cy="30" r="3" fill="#0f172a" />
            <circle cx="220" cy="160" r="3" fill="#0f172a" />
            <circle cx="155" cy="95" r="3" fill="#0f172a" />
            <circle cx="285" cy="95" r="3" fill="#0f172a" />
          </svg>
        );

      case 'bjt-hybrid':
        return (
          <svg viewBox="0 0 500 185" className="w-full h-auto" role="img" aria-label="Schéma équivalent simplifié aux paramètres hybrides du transistor bipolaire">
            <rect x="0" y="0" width="500" height="185" fill="#ffffff" />
            <rect x="92" y="18" width="316" height="145" fill="#f8fafc" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="5 4" rx="4" />
            {/* Input side */}
            <line x1="45" y1="48" x2="155" y2="48" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="155" y1="48" x2="155" y2="70" stroke="#0f172a" strokeWidth="1.6" />
            <rect x="142" y="70" width="26" height="52" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <text x="155" y="100" textAnchor="middle" className="fill-slate-900 text-[11px] font-mono">h₁₁</text>
            <line x1="155" y1="122" x2="155" y2="145" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="45" y1="145" x2="455" y2="145" stroke="#0f172a" strokeWidth="1.6" />
            <circle cx="45" cy="48" r="3.5" fill="#0f172a" />
            <text x="64" y="40" className="fill-slate-900 text-[11px] font-mono">B</text>
            <text x="115" y="40" className="fill-sky-800 text-[11px] font-mono">i_b →</text>
            <line x1="34" y1="138" x2="34" y2="58" stroke="#dc2626" strokeWidth="1.5" />
            <polygon points="34,52 30,61 38,61" fill="#dc2626" />
            <text x="6" y="100" className="fill-red-700 text-[11px] font-mono">v_be</text>
            {/* Output side */}
            <line x1="335" y1="48" x2="455" y2="48" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="335" y1="48" x2="335" y2="70" stroke="#0f172a" strokeWidth="1.6" />
            <circle cx="335" cy="96" r="24" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="335" y1="80" x2="335" y2="110" stroke="#0369a1" strokeWidth="1.8" />
            <polygon points="335,114 330,104 340,104" fill="#0369a1" />
            <text x="292" y="100" textAnchor="end" className="fill-sky-800 text-[12px] font-mono">β·i_b</text>
            <line x1="335" y1="120" x2="335" y2="145" stroke="#0f172a" strokeWidth="1.6" />
            <circle cx="455" cy="48" r="3.5" fill="#0f172a" />
            <text x="424" y="40" className="fill-slate-900 text-[11px] font-mono">C</text>
            <text x="366" y="40" className="fill-sky-800 text-[11px] font-mono">← i_c</text>
            <line x1="466" y1="138" x2="466" y2="58" stroke="#dc2626" strokeWidth="1.5" />
            <polygon points="466,52 462,61 470,61" fill="#dc2626" />
            <text x="474" y="100" className="fill-red-700 text-[11px] font-mono">v_ce</text>
            {/* Ground E */}
            <line x1="250" y1="145" x2="250" y2="160" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="230" y1="160" x2="270" y2="160" stroke="#0f172a" strokeWidth="2" />
            <text x="278" y="160" className="fill-slate-900 text-[11px] font-mono">E (masse)</text>
            <text x="250" y="34" textAnchor="middle" className="fill-slate-500 text-[10px]">Modèle simplifié : h₁₂ = 0 et h₂₂ = 0 (h₂₂⁻¹ = ∞)</text>
          </svg>
        );

      case 's1-ex10':
        return (
          <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Circuit Série 1 Exercice 10 et 12">
            <rect x="0" y="0" width="420" height="175" fill="#ffffff" />
            <polyline points="60,80 60,30 140,30" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="195,30 350,30 350,65" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="60,120 60,150 350,150 350,120" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            {/* E1 */}
            <circle cx="60" cy="100" r="19" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="60" y1="112" x2="60" y2="90" stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="60,84 56,93 64,93" fill="#0f172a" />
            <text x="34" y="104" textAnchor="end" className="fill-slate-800 text-[10.5px] font-mono">E₁=10V</text>
            {/* R1 */}
            <rect x="140" y="18" width="55" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <text x="167" y="13" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-mono">R₁=20kΩ</text>
            {/* Middle branch E2 + R2 */}
            <line x1="230" y1="30" x2="230" y2="48" stroke="#0f172a" strokeWidth="1.6" />
            <rect x="218" y="48" width="24" height="40" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <text x="210" y="72" textAnchor="end" className="fill-slate-800 text-[10.5px] font-mono">R₂=1kΩ</text>
            <line x1="230" y1="88" x2="230" y2="100" stroke="#0f172a" strokeWidth="1.6" />
            <circle cx="230" cy="117" r="17" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="230" y1="127" x2="230" y2="108" stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="230,103 226,111 234,111" fill="#0f172a" />
            <text x="206" y="121" textAnchor="end" className="fill-slate-800 text-[10.5px] font-mono">E₂=5V</text>
            <line x1="230" y1="134" x2="230" y2="150" stroke="#0f172a" strokeWidth="1.6" />
            {/* R3 */}
            <rect x="338" y="65" width="24" height="55" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.7" />
            <text x="369" y="96" className="fill-sky-900 text-[10.5px] font-mono">R₃=20kΩ</text>
            <circle cx="230" cy="30" r="3" fill="#0f172a" />
            <circle cx="230" cy="150" r="3" fill="#0f172a" />
          </svg>
        );

      case 's1-ex11':
        return (
          <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Circuit Série 1 Exercice 11, 13 et Examen 2024 Exercice 1">
            <rect x="0" y="0" width="420" height="175" fill="#ffffff" />
            <polyline points="60,80 60,30 140,30" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="195,30 350,30 350,65" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="60,120 60,150 350,150 350,120" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            {/* E1 */}
            <circle cx="60" cy="100" r="19" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="60" y1="112" x2="60" y2="90" stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="60,84 56,93 64,93" fill="#0f172a" />
            <text x="35" y="104" textAnchor="end" className="fill-slate-800 text-[10.5px] font-mono">E₁=10V</text>
            {/* R0 */}
            <rect x="140" y="18" width="55" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <text x="167" y="13" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-mono">R₀=1kΩ</text>
            {/* Middle branch R1 + current source N1 */}
            <line x1="230" y1="30" x2="230" y2="48" stroke="#0f172a" strokeWidth="1.6" />
            <rect x="218" y="48" width="24" height="36" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <text x="210" y="70" textAnchor="end" className="fill-slate-800 text-[10.5px] font-mono">R₁=2kΩ</text>
            <line x1="230" y1="84" x2="230" y2="96" stroke="#0f172a" strokeWidth="1.6" />
            {/* Double circle for current source */}
            <circle cx="230" cy="109" r="12" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.4" />
            <circle cx="230" cy="123" r="12" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.4" />
            <line x1="230" y1="131" x2="230" y2="103" stroke="#0369a1" strokeWidth="1.5" />
            <polygon points="230,98 226,106 234,106" fill="#0369a1" />
            <text x="249" y="120" className="fill-sky-800 text-[10.5px] font-mono">N₁=4mA</text>
            <line x1="230" y1="135" x2="230" y2="150" stroke="#0f172a" strokeWidth="1.6" />
            {/* RL */}
            <rect x="338" y="65" width="24" height="55" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.7" />
            <text x="369" y="96" className="fill-sky-900 text-[10.5px] font-mono">R_L=2kΩ</text>
            <circle cx="230" cy="30" r="3" fill="#0f172a" />
            <circle cx="230" cy="150" r="3" fill="#0f172a" />
          </svg>
        );

      case 's1-ex15':
        return (
          <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="Circuit Série 1 Exercice 15 et Examen 2025 Exercice 2">
            <rect x="0" y="0" width="460" height="175" fill="#ffffff" />
            <polyline points="60,80 60,34 195,34" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="255,34 395,34 395,80" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="60,120 60,148 395,148 395,120" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            {/* Current source eta */}
            <circle cx="60" cy="92" r="12" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.4" />
            <circle cx="60" cy="107" r="12" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.4" />
            <line x1="60" y1="114" x2="60" y2="86" stroke="#0369a1" strokeWidth="1.5" />
            <polygon points="60,81 56,89 64,89" fill="#0369a1" />
            <text x="41" y="103" textAnchor="end" className="fill-sky-800 text-[10.5px] font-mono">N=10mA</text>
            {/* R1 */}
            <line x1="145" y1="34" x2="145" y2="62" stroke="#0f172a" strokeWidth="1.6" />
            <rect x="133" y="62" width="24" height="54" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="145" y1="116" x2="145" y2="148" stroke="#0f172a" strokeWidth="1.6" />
            <text x="163" y="92" className="fill-slate-800 text-[10.5px] font-mono">R₁=10kΩ</text>
            {/* Branch X */}
            <rect x="195" y="22" width="60" height="24" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.7" />
            <text x="225" y="15" textAnchor="middle" className="fill-sky-900 text-[10.5px] font-mono">X = 2kΩ</text>
            <text x="172" y="25" className="fill-slate-700 text-[10px] font-mono">A</text>
            <text x="275" y="25" className="fill-slate-700 text-[10px] font-mono">B</text>
            <text x="225" y="60" textAnchor="middle" className="fill-red-700 text-[10px] font-mono">I_X →</text>
            {/* R2 */}
            <line x1="305" y1="34" x2="305" y2="62" stroke="#0f172a" strokeWidth="1.6" />
            <rect x="293" y="62" width="24" height="54" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="305" y1="116" x2="305" y2="148" stroke="#0f172a" strokeWidth="1.6" />
            <text x="323" y="92" className="fill-slate-800 text-[10.5px] font-mono">R₂=20kΩ</text>
            {/* Voltage source E */}
            <circle cx="395" cy="100" r="19" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="395" y1="112" x2="395" y2="90" stroke="#0f172a" strokeWidth="1.5" />
            <polygon points="395,84 391,93 399,93" fill="#0f172a" />
            <text x="420" y="104" className="fill-slate-800 text-[10.5px] font-mono">E=10V</text>
          </svg>
        );

      case 'exam2025-ex1':
        return (
          <svg viewBox="0 0 380 175" className="w-full h-auto" role="img" aria-label="Circuit Examen 2025 Exercice 1 : diode idéale en inverse avec source E et résistance R">
            <rect x="0" y="0" width="380" height="175" fill="#ffffff" />
            <polyline points="75,78 75,32 152,32" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="178,32 275,32 275,55" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="75,116 75,150 275,150 275,134" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            {/* Ve */}
            <circle cx="75" cy="97" r="19" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
            <text x="46" y="101" textAnchor="end" className="fill-slate-800 text-[11px] font-mono">V_e(t)</text>
            {/* Diode D pointing LEFT */}
            <polygon points="178,22 154,32 178,42" fill="#0369a1" stroke="#0f172a" strokeWidth="1.3" />
            <line x1="154" y1="20" x2="154" y2="44" stroke="#0f172a" strokeWidth="2.2" />
            <text x="166" y="56" textAnchor="middle" className="fill-slate-900 text-[11px] font-mono">D (idéale)</text>
            {/* E = 4V (+ on top) */}
            <line x1="258" y1="55" x2="292" y2="55" stroke="#0f172a" strokeWidth="2" />
            <line x1="266" y1="65" x2="284" y2="65" stroke="#0f172a" strokeWidth="2.6" />
            <text x="250" y="65" textAnchor="end" className="fill-slate-800 text-[11px] font-mono">E=4V</text>
            <line x1="275" y1="65" x2="275" y2="82" stroke="#0f172a" strokeWidth="1.6" />
            {/* R = 10k */}
            <rect x="263" y="82" width="24" height="52" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <text x="255" y="112" textAnchor="end" className="fill-slate-800 text-[10.5px] font-mono">R=10kΩ</text>
            {/* Vs arrow */}
            <line x1="316" y1="146" x2="316" y2="38" stroke="#dc2626" strokeWidth="1.5" />
            <polygon points="316,32 312,41 320,41" fill="#dc2626" />
            <text x="326" y="95" className="fill-red-700 text-[11px] font-mono">V_s</text>
            <text x="326" y="110" className="fill-slate-500 text-[9.5px]">(aux bornes de E+R)</text>
          </svg>
        );

      case 'exam2024-ex2':
        return (
          <svg viewBox="0 0 380 175" className="w-full h-auto" role="img" aria-label="Circuit Examen 2024 Exercice 2 : diode en série avec pile E=8V et résistance R=200Ω">
            <rect x="0" y="0" width="380" height="175" fill="#ffffff" />
            <polyline points="75,78 75,32 135,32" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="160,32 198,32" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="208,32 275,32 275,65" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="75,116 75,148 275,148 275,120" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            {/* Ve AC */}
            <circle cx="75" cy="97" r="19" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
            <path d="M64 97 Q69.5 87 75 97 T86 97" fill="none" stroke="#0369a1" strokeWidth="1.7" />
            <text x="48" y="101" textAnchor="end" className="fill-slate-800 text-[11px] font-mono">V_e(t)</text>
            {/* Diode D pointing RIGHT */}
            <polygon points="135,22 159,32 135,42" fill="#0369a1" stroke="#0f172a" strokeWidth="1.3" />
            <line x1="159" y1="20" x2="159" y2="44" stroke="#0f172a" strokeWidth="2.2" />
            <text x="147" y="57" textAnchor="middle" className="fill-slate-900 text-[11px] font-mono">D (V₀=0,6V)</text>
            {/* E = 8V (+ left, - right) */}
            <line x1="198" y1="18" x2="198" y2="46" stroke="#0f172a" strokeWidth="2" />
            <line x1="208" y1="24" x2="208" y2="40" stroke="#0f172a" strokeWidth="2.6" />
            <text x="203" y="13" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-mono">E=8V</text>
            {/* R = 200 */}
            <rect x="263" y="65" width="24" height="55" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.6" />
            <text x="255" y="96" textAnchor="end" className="fill-slate-800 text-[10.5px] font-mono">R=200Ω</text>
            {/* Vs arrow */}
            <line x1="316" y1="145" x2="316" y2="38" stroke="#dc2626" strokeWidth="1.5" />
            <polygon points="316,32 312,41 320,41" fill="#dc2626" />
            <text x="326" y="95" className="fill-red-700 text-[11px] font-mono">V_s</text>
          </svg>
        );

      case 'zener-reg':
        return (
          <svg viewBox="0 0 380 170" className="w-full h-auto" role="img" aria-label="Circuit de régulation par diode Zener">
            <rect x="0" y="0" width="380" height="170" fill="#ffffff" />
            <polyline points="68,75 68,32 135,32" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <polyline points="195,32 275,32 275,146 68,146 68,115" fill="none" stroke="#0f172a" strokeWidth="1.6" />
            <circle cx="68" cy="95" r="19" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="56" y1="86" x2="80" y2="86" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="60" y1="98" x2="76" y2="98" stroke="#0f172a" strokeWidth="2" />
            <text x="42" y="99" textAnchor="end" className="fill-slate-800 text-[11px] font-mono">V₁ / U₁</text>
            <rect x="135" y="20" width="60" height="24" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
            <text x="165" y="14" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">R</text>
            {/* Zener pointing UP */}
            <polygon points="262,102 275,76 288,102" fill="#0369a1" stroke="#0f172a" strokeWidth="1.3" />
            <polyline points="258,82 263,76 287,76 292,70" fill="none" stroke="#0f172a" strokeWidth="2" />
            <text x="249" y="94" textAnchor="end" className="fill-slate-900 text-[11px] font-mono">Dz</text>
            <line x1="316" y1="142" x2="316" y2="38" stroke="#dc2626" strokeWidth="1.5" />
            <polygon points="316,32 312,41 320,41" fill="#dc2626" />
            <text x="326" y="92" className="fill-red-700 text-[11px] font-mono">V_Z / U₂</text>
          </svg>
        );

      case 'bjt-ec':
        return (
          <svg viewBox="0 0 430 220" className="w-full h-auto" role="img" aria-label="Amplificateur à transistor bipolaire en Émetteur Commun">
            <rect x="0" y="0" width="430" height="220" fill="#ffffff" />
            <line x1="95" y1="22" x2="340" y2="22" stroke="#0f172a" strokeWidth="2" />
            <text x="348" y="26" className="fill-slate-900 text-[11px] font-mono">+V_CC</text>
            <line x1="40" y1="202" x2="380" y2="202" stroke="#0f172a" strokeWidth="2" />
            {/* Divider R1 / R2 */}
            <line x1="120" y1="22" x2="120" y2="48" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="110" y="48" width="20" height="42" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="104" y="73" textAnchor="end" className="fill-slate-800 text-[10px] font-mono">R₁</text>
            <line x1="120" y1="90" x2="120" y2="125" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="110" y="125" width="20" height="42" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="104" y="150" textAnchor="end" className="fill-slate-800 text-[10px] font-mono">R₂</text>
            <line x1="120" y1="167" x2="120" y2="202" stroke="#0f172a" strokeWidth="1.5" />
            {/* Input C1 */}
            <line x1="45" y1="108" x2="72" y2="108" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="72" y1="96" x2="72" y2="120" stroke="#0369a1" strokeWidth="2" />
            <line x1="79" y1="96" x2="79" y2="120" stroke="#0369a1" strokeWidth="2" />
            <text x="76" y="89" textAnchor="middle" className="fill-sky-800 text-[10px] font-mono">C₁</text>
            <line x1="79" y1="108" x2="215" y2="108" stroke="#0f172a" strokeWidth="1.5" />
            <text x="38" y="112" textAnchor="end" className="fill-slate-800 text-[10.5px] font-mono">V_e</text>
            {/* BJT */}
            <line x1="215" y1="88" x2="215" y2="128" stroke="#0f172a" strokeWidth="2.8" />
            <line x1="215" y1="98" x2="245" y2="82" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="215" y1="118" x2="245" y2="134" stroke="#0f172a" strokeWidth="1.6" />
            <polygon points="245,134 234,132 239,124" fill="#0f172a" />
            {/* RC */}
            <line x1="245" y1="82" x2="245" y2="72" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="235" y="34" width="20" height="38" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="262" y="57" className="fill-slate-800 text-[10px] font-mono">R_C</text>
            <line x1="245" y1="22" x2="245" y2="34" stroke="#0f172a" strokeWidth="1.5" />
            {/* RE // CE */}
            <line x1="245" y1="134" x2="245" y2="148" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="235" y="148" width="20" height="38" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="228" y="170" textAnchor="end" className="fill-slate-800 text-[10px] font-mono">R_E</text>
            <line x1="245" y1="186" x2="245" y2="202" stroke="#0f172a" strokeWidth="1.5" />
            <polyline points="245,140 288,140 288,162" fill="none" stroke="#0f172a" strokeWidth="1.4" />
            <line x1="276" y1="162" x2="300" y2="162" stroke="#0369a1" strokeWidth="2" />
            <line x1="276" y1="169" x2="300" y2="169" stroke="#0369a1" strokeWidth="2" />
            <line x1="288" y1="169" x2="288" y2="202" stroke="#0f172a" strokeWidth="1.4" />
            <text x="304" y="169" className="fill-sky-800 text-[10px] font-mono">C_E</text>
            {/* Output C2 + RL */}
            <line x1="245" y1="78" x2="306" y2="78" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="306" y1="66" x2="306" y2="90" stroke="#0369a1" strokeWidth="2" />
            <line x1="313" y1="66" x2="313" y2="90" stroke="#0369a1" strokeWidth="2" />
            <text x="310" y="59" textAnchor="middle" className="fill-sky-800 text-[10px] font-mono">C₂</text>
            <polyline points="313,78 355,78 355,112" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="345" y="112" width="20" height="48" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.6" />
            <line x1="355" y1="160" x2="355" y2="202" stroke="#0f172a" strokeWidth="1.5" />
            <text x="372" y="140" className="fill-sky-900 text-[10px] font-mono">R_L</text>
            <text x="392" y="108" className="fill-red-700 text-[11px] font-mono">V_s</text>
          </svg>
        );

      case 'bjt-cc-2025':
        return (
          <svg viewBox="0 0 430 235" className="w-full h-auto" role="img" aria-label="Amplificateur Collecteur Commun à découplage partiel (Examen 2025 Exercice 3)">
            <rect x="0" y="0" width="430" height="235" fill="#ffffff" />
            <line x1="85" y1="22" x2="335" y2="22" stroke="#0f172a" strokeWidth="2" />
            <text x="342" y="26" className="fill-slate-900 text-[11px] font-mono">+V_CC</text>
            <line x1="45" y1="216" x2="385" y2="216" stroke="#0f172a" strokeWidth="2" />
            {/* R1 */}
            <line x1="120" y1="22" x2="120" y2="45" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="110" y="45" width="20" height="42" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="103" y="70" textAnchor="end" className="fill-slate-800 text-[10px] font-mono">R₁=100k</text>
            <line x1="120" y1="87" x2="120" y2="105" stroke="#0f172a" strokeWidth="1.5" />
            {/* Input C1 */}
            <line x1="48" y1="105" x2="72" y2="105" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="72" y1="93" x2="72" y2="117" stroke="#0369a1" strokeWidth="2" />
            <line x1="79" y1="93" x2="79" y2="117" stroke="#0369a1" strokeWidth="2" />
            <text x="76" y="87" textAnchor="middle" className="fill-sky-800 text-[10px] font-mono">C₁</text>
            <line x1="79" y1="105" x2="210" y2="105" stroke="#0f172a" strokeWidth="1.5" />
            <text x="41" y="109" textAnchor="end" className="fill-slate-800 text-[10.5px] font-mono">V_e</text>
            {/* BJT collector directly to +VCC */}
            <line x1="210" y1="85" x2="210" y2="125" stroke="#0f172a" strokeWidth="2.8" />
            <line x1="210" y1="95" x2="240" y2="79" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="240" y1="79" x2="240" y2="22" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="210" y1="115" x2="240" y2="131" stroke="#0f172a" strokeWidth="1.6" />
            <polygon points="240,131 229,129 234,121" fill="#0f172a" />
            {/* RE1 & RE2 */}
            <line x1="240" y1="131" x2="240" y2="140" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="230" y="140" width="20" height="28" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="223" y="158" textAnchor="end" className="fill-slate-800 text-[9.5px] font-mono">R_E1=0.5k</text>
            <line x1="240" y1="168" x2="240" y2="178" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="230" y="178" width="20" height="28" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="223" y="196" textAnchor="end" className="fill-slate-800 text-[9.5px] font-mono">R_E2=0.5k</text>
            <line x1="240" y1="206" x2="240" y2="216" stroke="#0f172a" strokeWidth="1.5" />
            {/* CE decoupling ONLY RE2 */}
            <polyline points="240,173 292,173 292,188" fill="none" stroke="#0f172a" strokeWidth="1.4" />
            <line x1="280" y1="188" x2="304" y2="188" stroke="#0369a1" strokeWidth="2" />
            <line x1="280" y1="195" x2="304" y2="195" stroke="#0369a1" strokeWidth="2" />
            <line x1="292" y1="195" x2="292" y2="216" stroke="#0f172a" strokeWidth="1.4" />
            <text x="309" y="196" className="fill-sky-800 text-[10px] font-mono">C_E</text>
            {/* Output C2 from emitter */}
            <line x1="240" y1="133" x2="306" y2="133" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="306" y1="121" x2="306" y2="145" stroke="#0369a1" strokeWidth="2" />
            <line x1="313" y1="121" x2="313" y2="145" stroke="#0369a1" strokeWidth="2" />
            <text x="310" y="115" textAnchor="middle" className="fill-sky-800 text-[10px] font-mono">C₂</text>
            <polyline points="313,133 356,133 356,148" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="346" y="148" width="20" height="44" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.6" />
            <line x1="356" y1="192" x2="356" y2="216" stroke="#0f172a" strokeWidth="1.5" />
            <text x="372" y="174" className="fill-sky-900 text-[10px] font-mono">R_L=2k</text>
            <text x="388" y="146" className="fill-red-700 text-[10.5px] font-mono">V_s</text>
          </svg>
        );

      case 'bjt-bc':
        return (
          <svg viewBox="0 0 430 220" className="w-full h-auto" role="img" aria-label="Amplificateur en Base Commune">
            <rect x="0" y="0" width="430" height="220" fill="#ffffff" />
            <line x1="95" y1="22" x2="340" y2="22" stroke="#0f172a" strokeWidth="2" />
            <text x="348" y="26" className="fill-slate-900 text-[11px] font-mono">+V_CC</text>
            <line x1="40" y1="202" x2="380" y2="202" stroke="#0f172a" strokeWidth="2" />
            {/* R2 (top) / R1 (bottom) */}
            <line x1="120" y1="22" x2="120" y2="48" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="110" y="48" width="20" height="42" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="103" y="73" textAnchor="end" className="fill-slate-800 text-[10px] font-mono">R₂=6k</text>
            <line x1="120" y1="90" x2="120" y2="125" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="110" y="125" width="20" height="42" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="103" y="150" textAnchor="end" className="fill-slate-800 text-[10px] font-mono">R₁=2k</text>
            <line x1="120" y1="167" x2="120" y2="202" stroke="#0f172a" strokeWidth="1.5" />
            {/* C1 grounds base */}
            <line x1="54" y1="108" x2="72" y2="108" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="54" y1="108" x2="54" y2="202" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="72" y1="96" x2="72" y2="120" stroke="#0369a1" strokeWidth="2" />
            <line x1="79" y1="96" x2="79" y2="120" stroke="#0369a1" strokeWidth="2" />
            <text x="76" y="89" textAnchor="middle" className="fill-sky-800 text-[10px] font-mono">C₁</text>
            <line x1="79" y1="108" x2="215" y2="108" stroke="#0f172a" strokeWidth="1.5" />
            {/* BJT */}
            <line x1="215" y1="88" x2="215" y2="128" stroke="#0f172a" strokeWidth="2.8" />
            <line x1="215" y1="98" x2="245" y2="82" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="215" y1="118" x2="245" y2="134" stroke="#0f172a" strokeWidth="1.6" />
            <polygon points="245,134 234,132 239,124" fill="#0f172a" />
            {/* RC */}
            <line x1="245" y1="82" x2="245" y2="72" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="235" y="34" width="20" height="38" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="262" y="57" className="fill-slate-800 text-[10px] font-mono">R_C</text>
            <line x1="245" y1="22" x2="245" y2="34" stroke="#0f172a" strokeWidth="1.5" />
            {/* RE */}
            <line x1="245" y1="134" x2="245" y2="148" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="235" y="148" width="20" height="38" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="228" y="170" textAnchor="end" className="fill-slate-800 text-[10px] font-mono">R_E</text>
            <line x1="245" y1="186" x2="245" y2="202" stroke="#0f172a" strokeWidth="1.5" />
            {/* Input on Emitter C2 */}
            <line x1="245" y1="140" x2="282" y2="140" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="282" y1="129" x2="282" y2="151" stroke="#0369a1" strokeWidth="2" />
            <line x1="289" y1="129" x2="289" y2="151" stroke="#0369a1" strokeWidth="2" />
            <line x1="289" y1="140" x2="314" y2="140" stroke="#0f172a" strokeWidth="1.5" />
            <text x="285" y="124" textAnchor="middle" className="fill-sky-800 text-[9.5px] font-mono">C₂</text>
            <text x="319" y="144" className="fill-sky-900 text-[10.5px] font-mono">V_e</text>
            {/* Output on Collector C3 */}
            <line x1="245" y1="78" x2="306" y2="78" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="306" y1="66" x2="306" y2="90" stroke="#0369a1" strokeWidth="2" />
            <line x1="313" y1="66" x2="313" y2="90" stroke="#0369a1" strokeWidth="2" />
            <text x="310" y="59" textAnchor="middle" className="fill-sky-800 text-[9.5px] font-mono">C₃</text>
            <polyline points="313,78 355,78 355,112" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="345" y="112" width="20" height="48" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.6" />
            <line x1="355" y1="160" x2="355" y2="202" stroke="#0f172a" strokeWidth="1.5" />
            <text x="372" y="140" className="fill-sky-900 text-[10px] font-mono">R_L</text>
            <text x="392" y="108" className="fill-red-700 text-[10.5px] font-mono">V_s</text>
          </svg>
        );

      default:
        return null;
    }
  };

  const content = renderSvg();
  if (!content) return null;

  return (
    <div className={`${wrapClass} rounded-lg border border-slate-200 bg-white p-3`}>
      {content}
    </div>
  );
}
