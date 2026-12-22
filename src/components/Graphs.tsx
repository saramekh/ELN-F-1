import React from 'react';

interface GraphProps {
  id: string;
}

/**
 * Crisp static SVG graphs for solved exercises, exams, and course chapters.
 */
export function CourseGraph({ id }: GraphProps) {
  const render = () => {
    switch (id) {
      case 'rectifier-waves':
        return (
          <svg viewBox="0 0 500 165" className="w-full h-auto" role="img" aria-label="Comparaison redressement simple et double alternance">
            <rect x="0" y="0" width="500" height="165" fill="#ffffff" />
            {/* Simple */}
            <g transform="translate(15, 22)">
              <text x="108" y="0" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">Simple alternance (T_R = T)</text>
              <line x1="15" y1="74" x2="215" y2="74" stroke="#64748b" strokeWidth="1.2" />
              <line x1="20" y1="18" x2="20" y2="128" stroke="#64748b" strokeWidth="1.2" />
              <path d="M 20 74 Q 44 12 68 74 Q 92 136 116 74 Q 140 12 164 74 Q 188 136 212 74" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M 20 74 Q 44 12 68 74 L 116 74 Q 140 12 164 74 L 212 74" fill="none" stroke="#0369a1" strokeWidth="2.4" />
              <text x="14" y="42" textAnchor="end" className="fill-slate-600 text-[9.5px] font-mono">V_M</text>
              <text x="116" y="88" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-mono">T</text>
            </g>
            {/* Double */}
            <g transform="translate(260, 22)">
              <text x="108" y="0" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">Double alternance (T_R = T/2)</text>
              <line x1="15" y1="74" x2="215" y2="74" stroke="#64748b" strokeWidth="1.2" />
              <line x1="20" y1="18" x2="20" y2="128" stroke="#64748b" strokeWidth="1.2" />
              <path d="M 20 74 Q 44 12 68 74 Q 92 136 116 74 Q 140 12 164 74 Q 188 136 212 74" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M 20 74 Q 44 12 68 74 Q 92 12 116 74 Q 140 12 164 74 Q 188 12 212 74" fill="none" stroke="#059669" strokeWidth="2.4" />
              <text x="14" y="42" textAnchor="end" className="fill-slate-600 text-[9.5px] font-mono">V_M</text>
              <text x="68" y="88" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-mono">T/2</text>
              <text x="116" y="88" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-mono">T</text>
            </g>
          </svg>
        );

      case 'exam2025-ex1-curves': {
        // Transfer Vs = f(Ve) for Ve in [-10, 10], Vs = Ve if Ve < 4 else 4
        const timePts = Array.from({ length: 121 }, (_, i) => {
          const t = (i / 120) * 2 * Math.PI;
          const ve = 10 * Math.sin(t);
          const vs = ve < 4 ? ve : 4;
          return { x: 24 + (i / 120) * 200, ye: 92 - ve * 5.2, ys: 92 - vs * 5.2 };
        });
        const vePath = timePts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.ye.toFixed(1)}`).join(' ');
        const vsPath = timePts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.ys.toFixed(1)}`).join(' ');
        return (
          <svg viewBox="0 0 510 185" className="w-full h-auto" role="img" aria-label="Courbes Examen 2025 Exercice 1 : Vs=f(Ve) et Vs(t)">
            <rect x="0" y="0" width="510" height="185" fill="#ffffff" />
            {/* Left: Transfer Vs = f(Ve) */}
            <g>
              <text x="115" y="18" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">Transfert V_s = f(V_e)</text>
              <line x1="25" y1="92" x2="210" y2="92" stroke="#64748b" strokeWidth="1.2" />
              <line x1="115" y1="30" x2="115" y2="155" stroke="#64748b" strokeWidth="1.2" />
              {/* dashed reference at 4V */}
              <line x1="143" y1="92" x2="143" y2="64" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
              <line x1="115" y1="64" x2="143" y2="64" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
              {/* Vs curve */}
              <polyline points="45,144 143,64 195,64" fill="none" stroke="#dc2626" strokeWidth="2.5" />
              <circle cx="143" cy="64" r="3.5" fill="#dc2626" />
              <text x="143" y="106" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-mono">4V</text>
              <text x="108" y="67" textAnchor="end" className="fill-red-700 text-[9.5px] font-mono">4V</text>
              <text x="188" y="106" className="fill-slate-600 text-[9.5px] font-mono">+10</text>
              <text x="38" y="106" className="fill-slate-600 text-[9.5px] font-mono">−10</text>
              <text x="108" y="149" textAnchor="end" className="fill-slate-600 text-[9.5px] font-mono">−10</text>
            </g>
            {/* Right: Waveform Vs(t) */}
            <g transform="translate(260, 0)">
              <text x="124" y="18" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">Signal de sortie V_s(t)</text>
              <line x1="20" y1="92" x2="230" y2="92" stroke="#64748b" strokeWidth="1.2" />
              <line x1="24" y1="30" x2="24" y2="155" stroke="#64748b" strokeWidth="1.2" />
              <line x1="24" y1={92 - 4 * 5.2} x2="225" y2={92 - 4 * 5.2} stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
              <path d={vePath} fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
              <path d={vsPath} fill="none" stroke="#dc2626" strokeWidth="2.4" />
              <text x="18" y={92 - 4 * 5.2 + 3} textAnchor="end" className="fill-red-700 text-[9.5px] font-mono">4V</text>
              <text x="18" y={92 + 52 + 3} textAnchor="end" className="fill-slate-600 text-[9.5px] font-mono">−10</text>
              <text x="18" y={92 - 52 + 3} textAnchor="end" className="fill-slate-600 text-[9.5px] font-mono">+10</text>
            </g>
          </svg>
        );
      }

      case 'exam2024-ex2-curves': {
        // Vs = 0 if Ve <= 8.6 else Ve - 8.6, Vmax = 18 -> peak = 9.4V
        const timePts = Array.from({ length: 121 }, (_, i) => {
          const t = (i / 120) * 2 * Math.PI;
          const ve = 18 * Math.sin(t);
          const vs = ve > 8.6 ? ve - 8.6 : 0;
          return { x: 24 + (i / 120) * 200, ye: 105 - ve * 3.1, ys: 105 - vs * 3.1 };
        });
        const vePath = timePts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.ye.toFixed(1)}`).join(' ');
        const vsPath = timePts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.ys.toFixed(1)}`).join(' ');
        return (
          <svg viewBox="0 0 510 185" className="w-full h-auto" role="img" aria-label="Courbes Examen 2024 Exercice 2 : Vs=f(Ve) et Vs(t)">
            <rect x="0" y="0" width="510" height="185" fill="#ffffff" />
            <g>
              <text x="115" y="18" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">Transfert V_s = f(V_e)</text>
              <line x1="25" y1="125" x2="210" y2="125" stroke="#64748b" strokeWidth="1.2" />
              <line x1="95" y1="30" x2="95" y2="155" stroke="#64748b" strokeWidth="1.2" />
              <polyline points="30,125 142,125 194,73" fill="none" stroke="#0369a1" strokeWidth="2.5" />
              <line x1="194" y1="125" x2="194" y2="73" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
              <line x1="95" y1="73" x2="194" y2="73" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
              <text x="142" y="140" textAnchor="middle" className="fill-sky-800 text-[9.5px] font-mono">8,6V</text>
              <text x="194" y="140" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-mono">18V</text>
              <text x="89" y="76" textAnchor="end" className="fill-sky-800 text-[9.5px] font-mono">9,4V</text>
            </g>
            <g transform="translate(260, 0)">
              <text x="124" y="18" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">Signal V_s(t) (pic = 9,4 V)</text>
              <line x1="20" y1="105" x2="230" y2="105" stroke="#64748b" strokeWidth="1.2" />
              <line x1="24" y1="30" x2="24" y2="170" stroke="#64748b" strokeWidth="1.2" />
              <path d={vePath} fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
              <path d={vsPath} fill="none" stroke="#0369a1" strokeWidth="2.4" />
              <text x="18" y={105 - 9.4 * 3.1 + 3} textAnchor="end" className="fill-sky-800 text-[9.5px] font-mono">9,4</text>
              <text x="18" y={105 - 18 * 3.1 + 3} textAnchor="end" className="fill-slate-600 text-[9.5px] font-mono">18</text>
              <text x="18" y={105 + 18 * 3.1 + 3} textAnchor="end" className="fill-slate-600 text-[9.5px] font-mono">−18</text>
            </g>
          </svg>
        );
      }

      case 's32-ex10-curves': {
        const timePts = Array.from({ length: 121 }, (_, i) => {
          const t = (i / 120) * 2 * Math.PI;
          const ve = 15 * Math.sin(t);
          const vs = Math.max(-5, Math.min(10, ve));
          return { x: 35 + (i / 120) * 340, ye: 88 - ve * 3.8, ys: 88 - vs * 3.8 };
        });
        const vePath = timePts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.ye.toFixed(1)}`).join(' ');
        const vsPath = timePts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.ys.toFixed(1)}`).join(' ');
        return (
          <svg viewBox="0 0 410 170" className="w-full h-auto" role="img" aria-label="Signal écrêté double alternance entre -5V et +10V">
            <rect x="0" y="0" width="410" height="170" fill="#ffffff" />
            <line x1="30" y1="88" x2="385" y2="88" stroke="#64748b" strokeWidth="1.2" />
            <line x1="35" y1="18" x2="35" y2="155" stroke="#64748b" strokeWidth="1.2" />
            <line x1="35" y1={88 - 10 * 3.8} x2="375" y2={88 - 10 * 3.8} stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
            <line x1="35" y1={88 + 5 * 3.8} x2="375" y2={88 + 5 * 3.8} stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
            <path d={vePath} fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d={vsPath} fill="none" stroke="#0369a1" strokeWidth="2.5" />
            <text x="28" y={88 - 15 * 3.8 + 4} textAnchor="end" className="fill-slate-500 text-[9.5px] font-mono">+15</text>
            <text x="28" y={88 - 10 * 3.8 + 4} textAnchor="end" className="fill-sky-800 text-[9.5px] font-mono">+10</text>
            <text x="28" y={88 + 5 * 3.8 + 4} textAnchor="end" className="fill-sky-800 text-[9.5px] font-mono">−5</text>
            <text x="28" y={88 + 15 * 3.8 + 4} textAnchor="end" className="fill-slate-500 text-[9.5px] font-mono">−15</text>
          </svg>
        );
      }

      case 'dcs-bjt':
        return (
          <svg viewBox="0 0 380 185" className="w-full h-auto" role="img" aria-label="Droite de charge statique du transistor bipolaire avec zone active, blocage et saturation">
            <rect x="0" y="0" width="380" height="185" fill="#ffffff" />
            <line x1="48" y1="150" x2="345" y2="150" stroke="#334155" strokeWidth="1.5" />
            <line x1="48" y1="22" x2="48" y2="150" stroke="#334155" strokeWidth="1.5" />
            {/* Characteristic curves */}
            {[20, 48, 76, 104, 132].map((y, idx) => (
              <path
                key={idx}
                d={`M 48 150 Q 62 ${y} 88 ${y} L 325 ${y - 6}`}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="1.3"
              />
            ))}
            {/* DCS line */}
            <line x1="72" y1="28" x2="305" y2="146" stroke="#0369a1" strokeWidth="2.4" />
            {/* Points */}
            <circle cx="72" cy="28" r="4" fill="#dc2626" />
            <text x="80" y="25" className="fill-red-700 text-[9.5px] font-medium">Saturation (I_Csat ≈ V_CC/R_C)</text>
            <circle cx="305" cy="146" r="4" fill="#dc2626" />
            <text x="290" y="135" textAnchor="end" className="fill-red-700 text-[9.5px] font-medium">Blocage (I_B = 0)</text>
            <circle cx="188" cy="87" r="4.8" fill="#059669" />
            <line x1="188" y1="87" x2="188" y2="150" stroke="#059669" strokeDasharray="3 3" strokeWidth="1.2" />
            <line x1="48" y1="87" x2="188" y2="87" stroke="#059669" strokeDasharray="3 3" strokeWidth="1.2" />
            <text x="197" y="81" className="fill-emerald-800 text-[10.5px] font-semibold">Q (V_CE0, I_C0)</text>
            <text x="188" y="165" textAnchor="middle" className="fill-emerald-800 text-[9.5px] font-mono">V_CE0</text>
            <text x="42" y="90" textAnchor="end" className="fill-emerald-800 text-[9.5px] font-mono">I_C0</text>
            <text x="305" y="165" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-mono">V_CC</text>
            <text x="350" y="153" className="fill-slate-700 text-[9.5px] font-mono">V_CE</text>
            <text x="44" y="15" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-mono">I_C</text>
          </svg>
        );

      default:
        return null;
    }
  };

  const svg = render();
  if (!svg) return null;

  return (
    <div className="w-full max-w-[560px] mx-auto rounded-lg border border-slate-200 bg-white p-3">
      {svg}
    </div>
  );
}
