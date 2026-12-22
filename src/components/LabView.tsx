import { useMemo, useState } from 'react';

type LabMode = 'diode' | 'bjt' | 'zener';
type DiodeCircuit = 'half' | 'full' | 'double-clip' | 'exam-2025';

export function LabView() {
  const [mode, setMode] = useState<LabMode>('diode');

  // Diode / Clipper state
  const [diodeCircuit, setDiodeCircuit] = useState<DiodeCircuit>('double-clip');
  const [vMax, setVMax] = useState(15);
  const [e1, setE1] = useState(10);
  const [e2, setE2] = useState(5);
  const [vThreshold, setVThreshold] = useState(0);

  // BJT Load-line state
  const [vcc, setVcc] = useState(15);
  const [rc, setRc] = useState(1.0); // kΩ
  const [re, setRe] = useState(0.5); // kΩ
  const [rb, setRb] = useState(220); // kΩ
  const [beta, setBeta] = useState(100);
  const [vbe, setVbe] = useState(0.7);

  // Zener state
  const [vz0, setVz0] = useState(15);
  const [rz, setRz] = useState(2);
  const [rSeries, setRSeries] = useState(680);
  const [vIn, setVIn] = useState(28);
  const [pzMax, setPzMax] = useState(0.5);

  // Diode simulation computation
  const diodeCalc = useMemo(() => {
    const evalVs = (ve: number) => {
      switch (diodeCircuit) {
        case 'half':
          return ve > vThreshold ? ve - vThreshold : 0;
        case 'full': {
          const drop = vThreshold * 2;
          return Math.abs(ve) > drop ? Math.abs(ve) - drop : 0;
        }
        case 'double-clip':
          return Math.max(-(e2 + vThreshold), Math.min(e1 + vThreshold, ve));
        case 'exam-2025':
          // D cathode -> Ve, anode -> E1 + R
          return ve < e1 - vThreshold ? ve : e1;
      }
    };

    const samples = 140;
    const wave = Array.from({ length: samples + 1 }, (_, i) => {
      const theta = (i / samples) * 2 * Math.PI;
      const ve = vMax * Math.sin(theta);
      const vs = evalVs(ve);
      return { x: i / samples, ve, vs };
    });

    const transfer = Array.from({ length: 101 }, (_, i) => {
      const ve = -vMax + (i / 100) * (2 * vMax);
      return { ve, vs: evalVs(ve) };
    });

    const vsMax = Math.max(...wave.map((p) => p.vs));
    const vsMin = Math.min(...wave.map((p) => p.vs));
    const vsAvg = wave.reduce((s, p) => s + p.vs, 0) / wave.length;
    const vsRms = Math.sqrt(wave.reduce((s, p) => s + p.vs * p.vs, 0) / wave.length);

    return { wave, transfer, vsMax, vsMin, vsAvg, vsRms };
  }, [diodeCircuit, vMax, e1, e2, vThreshold]);

  // BJT load line computation
  const bjtCalc = useMemo(() => {
    const rTot = Math.max(0.1, rc + re);
    const icSat = vcc / rTot; // mA
    const ib = Math.max(0, (vcc - vbe) / (rb + (beta + 1) * re)); // mA
    const icIdeal = beta * ib;
    const saturated = icIdeal >= icSat;
    const blocked = ib <= 0.0001;
    const icQ = blocked ? 0 : Math.min(icIdeal, icSat);
    const vceQ = blocked ? vcc : saturated ? 0.1 : Math.max(0, vcc - icQ * rTot);
    const regime = blocked ? 'Blocage' : saturated ? 'Saturation' : 'Zone active';
    return { rTot, icSat, ib, icQ, vceQ, regime, saturated, blocked };
  }, [vcc, rc, re, rb, beta, vbe]);

  // Zener regulator computation
  const zenerCalc = useMemo(() => {
    const izMax = (pzMax / vz0) * 1000; // mA
    const conducting = vIn > vz0;
    const iz = conducting ? ((vIn - vz0) / (rSeries + rz)) * 1000 : 0; // mA
    const vz = conducting ? vz0 + (rz * iz) / 1000 : vIn;
    const pz = (vz * iz) / 1000; // W
    const overloaded = pz > pzMax;
    const rMin = vIn > vz0 ? (vIn - vz0) / (izMax / 1000) : 0;
    return { izMax, conducting, iz, vz, pz, overloaded, rMin };
  }, [vz0, rz, rSeries, vIn, pzMax]);

  const scaleWaveY = (v: number) => 100 - (v / Math.max(5, vMax)) * 76;
  const scaleTxX = (v: number) => 135 + (v / Math.max(5, vMax)) * 95;
  const scaleTxY = (v: number) => 100 - (v / Math.max(5, vMax)) * 76;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="mb-6 pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-medium text-slate-500">
            Simulation temps réel · Ajustez les paramètres du cours et des examens
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Laboratoire interactif
          </h1>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/60 rounded-lg self-start">
          {[
            { id: 'diode' as LabMode, label: 'Diodes & écrêteurs' },
            { id: 'bjt' as LabMode, label: 'Droite de charge BJT' },
            { id: 'zener' as LabMode, label: 'Régulateur Zener' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                mode === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mode 1: Diode & Clipper */}
      {mode === 'diode' && (
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Time-domain waveform */}
              <div className="rounded-xl bg-white border border-slate-200 p-4">
                <p className="text-xs font-semibold text-slate-800 mb-2">
                  Allure temporelle V_e(t) et V_s(t)
                </p>
                <svg viewBox="0 0 300 200" className="w-full h-auto" role="img" aria-label="Courbe temporelle interactive">
                  <rect x="0" y="0" width="300" height="200" fill="#ffffff" />
                  <line x1="28" y1="100" x2="288" y2="100" stroke="#94a3b8" strokeWidth="1.2" />
                  <line x1="28" y1="16" x2="28" y2="184" stroke="#94a3b8" strokeWidth="1.2" />
                  <path
                    d={diodeCalc.wave
                      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${(28 + p.x * 255).toFixed(1)} ${scaleWaveY(p.ve).toFixed(1)}`)
                      .join(' ')}
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                  />
                  <path
                    d={diodeCalc.wave
                      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${(28 + p.x * 255).toFixed(1)} ${scaleWaveY(p.vs).toFixed(1)}`)
                      .join(' ')}
                    fill="none"
                    stroke="#0369a1"
                    strokeWidth="2.5"
                  />
                  <text x="23" y="28" textAnchor="end" className="fill-slate-500 text-[9.5px] font-mono">+{vMax}</text>
                  <text x="23" y="178" textAnchor="end" className="fill-slate-500 text-[9.5px] font-mono">−{vMax}</text>
                </svg>
              </div>

              {/* Transfer curve */}
              <div className="rounded-xl bg-white border border-slate-200 p-4">
                <p className="text-xs font-semibold text-slate-800 mb-2">
                  Caractéristique de transfert V_s = f(V_e)
                </p>
                <svg viewBox="0 0 270 200" className="w-full h-auto" role="img" aria-label="Caractéristique de transfert interactive">
                  <rect x="0" y="0" width="270" height="200" fill="#ffffff" />
                  <line x1="25" y1="100" x2="245" y2="100" stroke="#94a3b8" strokeWidth="1.2" />
                  <line x1="135" y1="16" x2="135" y2="184" stroke="#94a3b8" strokeWidth="1.2" />
                  <path
                    d={diodeCalc.transfer
                      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${scaleTxX(p.ve).toFixed(1)} ${scaleTxY(p.vs).toFixed(1)}`)
                      .join(' ')}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="2.4"
                  />
                  <text x="242" y="114" textAnchor="end" className="fill-slate-500 text-[9.5px] font-mono">V_e (+{vMax})</text>
                  <text x="140" y="24" className="fill-slate-500 text-[9.5px] font-mono">V_s</text>
                </svg>
              </div>
            </div>

            {/* Live metrics strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'V_s max', value: `${diodeCalc.vsMax.toFixed(2)} V` },
                { label: 'V_s min', value: `${diodeCalc.vsMin.toFixed(2)} V` },
                { label: 'V_s moyen', value: `${diodeCalc.vsAvg.toFixed(2)} V` },
                { label: 'V_s efficace', value: `${diodeCalc.vsRms.toFixed(2)} V` },
              ].map((m) => (
                <div key={m.label} className="rounded-lg bg-white border border-slate-200 px-4 py-3">
                  <p className="text-xs text-slate-500">{m.label}</p>
                  <p className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <aside className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="diode-mode" className="text-xs font-semibold text-slate-800">
                Type de montage
              </label>
              <select
                id="diode-mode"
                value={diodeCircuit}
                onChange={(e) => setDiodeCircuit(e.target.value as DiodeCircuit)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-sky-700"
              >
                <option value="double-clip">Double écrêteur (Série 3 Ex 10)</option>
                <option value="exam-2025">Diode inversée + E (Examen 2025)</option>
                <option value="half">Redresseur simple alternance</option>
                <option value="full">Redresseur pont de Graetz</option>
              </select>
            </div>

            <SliderControl
              label="Amplitude V_max"
              value={vMax}
              min={5}
              max={28}
              step={1}
              unit="V"
              onChange={setVMax}
            />
            {(diodeCircuit === 'double-clip' || diodeCircuit === 'exam-2025') && (
              <SliderControl
                label={diodeCircuit === 'exam-2025' ? 'Seuil E' : 'Écrêtage haut E₁'}
                value={e1}
                min={0}
                max={20}
                step={0.5}
                unit="V"
                onChange={setE1}
              />
            )}
            {diodeCircuit === 'double-clip' && (
              <SliderControl
                label="Écrêtage bas E₂"
                value={e2}
                min={0}
                max={20}
                step={0.5}
                unit="V"
                onChange={setE2}
              />
            )}
            <SliderControl
              label="Tension seuil V₀"
              value={vThreshold}
              min={0}
              max={1.2}
              step={0.1}
              unit="V"
              onChange={setVThreshold}
            />
          </aside>
        </div>
      )}

      {/* Mode 2: BJT Load Line */}
      {mode === 'bjt' && (
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
          <div className="flex flex-col gap-5">
            <div className="rounded-xl bg-white border border-slate-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold text-slate-800">
                  Droite de charge statique I_C = f(V_CE)
                </p>
                <span
                  className={`text-xs font-semibold ${
                    bjtCalc.saturated || bjtCalc.blocked ? 'text-red-700' : 'text-emerald-700'
                  }`}
                >
                  {bjtCalc.saturated || bjtCalc.blocked ? '▲' : '●'} {bjtCalc.regime}
                </span>
              </div>
              <svg viewBox="0 0 480 250" className="w-full h-auto" role="img" aria-label="Droite de charge statique interactive">
                <rect x="0" y="0" width="480" height="250" fill="#ffffff" />
                <line x1="52" y1="208" x2="450" y2="208" stroke="#64748b" strokeWidth="1.4" />
                <line x1="52" y1="20" x2="52" y2="208" stroke="#64748b" strokeWidth="1.4" />
                {(() => {
                  const maxV = Math.max(20, vcc + 2);
                  const maxI = Math.max(15, bjtCalc.icSat * 1.15);
                  const px = (v: number) => 52 + (v / maxV) * 380;
                  const py = (i: number) => 208 - (i / maxI) * 175;
                  return (
                    <>
                      <line
                        x1={px(0)}
                        y1={py(bjtCalc.icSat)}
                        x2={px(vcc)}
                        y2={py(0)}
                        stroke="#0369a1"
                        strokeWidth="2.5"
                      />
                      <line
                        x1={px(bjtCalc.vceQ)}
                        y1={py(bjtCalc.icQ)}
                        x2={px(bjtCalc.vceQ)}
                        y2={208}
                        stroke="#059669"
                        strokeDasharray="4 3"
                        strokeWidth="1.2"
                      />
                      <line
                        x1={52}
                        y1={py(bjtCalc.icQ)}
                        x2={px(bjtCalc.vceQ)}
                        y2={py(bjtCalc.icQ)}
                        stroke="#059669"
                        strokeDasharray="4 3"
                        strokeWidth="1.2"
                      />
                      <circle
                        cx={px(bjtCalc.vceQ)}
                        cy={py(bjtCalc.icQ)}
                        r="5.5"
                        fill={bjtCalc.saturated || bjtCalc.blocked ? '#dc2626' : '#059669'}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      <text x={px(bjtCalc.vceQ) + 10} y={py(bjtCalc.icQ) - 8} className="fill-slate-900 text-[11px] font-mono font-semibold">
                        Q({bjtCalc.vceQ.toFixed(1)}V ; {bjtCalc.icQ.toFixed(2)}mA)
                      </text>
                      <text x={px(vcc)} y={224} textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
                        V_CC={vcc}V
                      </text>
                      <text x={46} y={py(bjtCalc.icSat) + 3} textAnchor="end" className="fill-slate-600 text-[10px] font-mono">
                        {bjtCalc.icSat.toFixed(1)}mA
                      </text>
                      <text x="454" y="212" className="fill-slate-600 text-[10px] font-mono">V_CE</text>
                      <text x="48" y="14" textAnchor="end" className="fill-slate-600 text-[10px] font-mono">I_C</text>
                    </>
                  );
                })()}
              </svg>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'I_B0', value: `${(bjtCalc.ib * 1000).toFixed(1)} µA` },
                { label: 'I_C0', value: `${bjtCalc.icQ.toFixed(2)} mA` },
                { label: 'V_CE0', value: `${bjtCalc.vceQ.toFixed(2)} V` },
                { label: 'I_Csat', value: `${bjtCalc.icSat.toFixed(2)} mA` },
              ].map((m) => (
                <div key={m.label} className="rounded-lg bg-white border border-slate-200 px-4 py-3">
                  <p className="text-xs text-slate-500">{m.label}</p>
                  <p className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col gap-5">
            <SliderControl label="V_CC" value={vcc} min={5} max={24} step={1} unit="V" onChange={setVcc} />
            <SliderControl label="R_C" value={rc} min={0.2} max={5} step={0.1} unit="kΩ" onChange={setRc} />
            <SliderControl label="R_E" value={re} min={0} max={2} step={0.1} unit="kΩ" onChange={setRe} />
            <SliderControl label="R_B" value={rb} min={50} max={500} step={10} unit="kΩ" onChange={setRb} />
            <SliderControl label="Gain β" value={beta} min={50} max={350} step={10} unit="" onChange={setBeta} />
            <SliderControl label="V_BE" value={vbe} min={0.4} max={0.8} step={0.05} unit="V" onChange={setVbe} />
          </aside>
        </div>
      )}

      {/* Mode 3: Zener Regulator */}
      {mode === 'zener' && (
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
          <div className="flex flex-col gap-5">
            <div className="rounded-xl bg-white border border-slate-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold text-slate-800">
                  Régulation U₂ = f(U₁)
                </p>
                <span
                  className={`text-xs font-semibold ${
                    zenerCalc.overloaded
                      ? 'text-red-700'
                      : zenerCalc.conducting
                      ? 'text-emerald-700'
                      : 'text-amber-700'
                  }`}
                >
                  {zenerCalc.overloaded
                    ? '▲ Surcharge (P_Z > P_Zmax)'
                    : zenerCalc.conducting
                    ? '● En régulation'
                    : '○ Bloquée (U₁ ≤ V_Z0)'}
                </span>
              </div>
              <svg viewBox="0 0 480 230" className="w-full h-auto" role="img" aria-label="Courbe de régulation Zener">
                <rect x="0" y="0" width="480" height="230" fill="#ffffff" />
                <line x1="52" y1="194" x2="450" y2="194" stroke="#64748b" strokeWidth="1.4" />
                <line x1="52" y1="20" x2="52" y2="194" stroke="#64748b" strokeWidth="1.4" />
                {(() => {
                  const maxU1 = 50;
                  const maxU2 = Math.max(25, vz0 + 10);
                  const px = (u: number) => 52 + (u / maxU1) * 380;
                  const py = (u: number) => 194 - (u / maxU2) * 160;
                  const u2At50 = vz0 + (rz * ((50 - vz0) / (rSeries + rz)));
                  return (
                    <>
                      <polyline
                        points={`${px(0)},${py(0)} ${px(vz0)},${py(vz0)} ${px(maxU1)},${py(u2At50)}`}
                        fill="none"
                        stroke="#0369a1"
                        strokeWidth="2.5"
                      />
                      <circle
                        cx={px(vIn)}
                        cy={py(zenerCalc.vz)}
                        r="5.5"
                        fill={zenerCalc.overloaded ? '#dc2626' : '#059669'}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      <text x={px(vIn)} y={py(zenerCalc.vz) - 10} textAnchor="middle" className="fill-slate-900 text-[10.5px] font-mono font-semibold">
                        ({vIn}V ; {zenerCalc.vz.toFixed(2)}V)
                      </text>
                      <text x={px(vz0)} y={210} textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
                        V_Z0={vz0}V
                      </text>
                      <text x="454" y="198" className="fill-slate-600 text-[10px] font-mono">U₁</text>
                      <text x="46" y="18" textAnchor="end" className="fill-slate-600 text-[10px] font-mono">U₂</text>
                    </>
                  );
                })()}
              </svg>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Tension V_Z', value: `${zenerCalc.vz.toFixed(2)} V` },
                { label: 'Courant I_Z', value: `${zenerCalc.iz.toFixed(1)} mA` },
                { label: 'Puissance P_Z', value: `${zenerCalc.pz.toFixed(3)} W` },
                { label: 'R_min sécurité', value: `${zenerCalc.rMin.toFixed(0)} Ω` },
              ].map((m) => (
                <div key={m.label} className="rounded-lg bg-white border border-slate-200 px-4 py-3">
                  <p className="text-xs text-slate-500">{m.label}</p>
                  <p className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col gap-5">
            <SliderControl label="Entrée V₁" value={vIn} min={0} max={50} step={1} unit="V" onChange={setVIn} />
            <SliderControl label="Résistance R" value={rSeries} min={50} max={4000} step={10} unit="Ω" onChange={setRSeries} />
            <SliderControl label="V_Z0" value={vz0} min={3} max={25} step={1} unit="V" onChange={setVz0} />
            <SliderControl label="r_Z interne" value={rz} min={0} max={30} step={1} unit="Ω" onChange={setRz} />
            <SliderControl label="P_Zmax" value={pzMax} min={0.25} max={2} step={0.25} unit="W" onChange={setPzMax} />
          </aside>
        </div>
      )}
    </div>
  );
}

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
}

function SliderControl({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: SliderControlProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="font-mono font-semibold text-slate-900 tabular-nums">
          {value} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="lab-slider w-full"
      />
    </div>
  );
}
