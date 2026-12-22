import { useEffect, useState } from 'react';
import { Check, Eye, EyeOff, Pause, Play, RotateCcw } from 'lucide-react';
import { EXAM_PAPERS } from '../data/examsData';
import { FormulaBlock } from './MathFormula';
import { SchematicDiagram } from './Schematics';
import { CourseGraph } from './Graphs';

interface ExamsViewProps {
  gradedExamExercises: string[];
  onToggleGraded: (id: string) => void;
}

const EXAM_DURATION_SECONDS = 90 * 60; // 1h30

export function ExamsView({ gradedExamExercises, onToggleGraded }: ExamsViewProps) {
  const [selectedExamId, setSelectedExamId] = useState<'2025' | '2024'>('2025');
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const handle = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(handle);
  }, [timerRunning]);

  const exam = EXAM_PAPERS.find((e) => e.id === selectedExamId) ?? EXAM_PAPERS[0];

  const earnedPoints = exam.exercises.reduce(
    (sum, ex) => sum + (gradedExamExercises.includes(ex.id) ? ex.points : 0),
    0
  );

  const formatClock = (total: number) => {
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="mb-6 pb-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-medium text-slate-500">
            Sujets officiels USTHB · Corrigés complets et schémas de transfert
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Examens &amp; solutions
          </h1>
        </div>

        {/* Exam timer & self-score strip */}
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white border border-slate-200 px-4 py-2.5">
          <div className="flex items-center gap-2 pr-3 border-r border-slate-200">
            <span className="text-xs text-slate-500">Chrono</span>
            <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
              {formatClock(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              aria-label={timerRunning ? 'Mettre en pause' : 'Démarrer le chronomètre'}
              className="p-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(EXAM_DURATION_SECONDS);
              }}
              aria-label="Réinitialiser le chronomètre"
              className="p-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Auto-évaluation</span>
            <span className="font-mono text-sm font-semibold text-sky-800 tabular-nums">
              {earnedPoints}/20
            </span>
          </div>
        </div>
      </div>

      {/* Session Selector */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/60 rounded-lg self-start">
          {EXAM_PAPERS.map((paper) => (
            <button
              key={paper.id}
              type="button"
              onClick={() => setSelectedExamId(paper.id)}
              className={`px-4 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                selectedExamId === paper.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Examen {paper.id}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-600">
          {exam.date} · Durée {exam.duration} · {exam.scaleLabel}
        </p>
      </div>

      {/* Exam Exercises */}
      <div className="flex flex-col gap-6">
        {exam.exercises.map((ex) => {
          const isOpen = !!openSolutions[ex.id];
          const isGraded = gradedExamExercises.includes(ex.id);
          return (
            <article
              key={ex.id}
              className="rounded-xl bg-white border border-slate-200 overflow-hidden"
            >
              <div className="p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-slate-500 tabular-nums">
                      {ex.numberLabel} · {ex.points} points
                    </p>
                    <h2 className="text-lg font-semibold text-slate-900">{ex.title}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleGraded(ex.id)}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isGraded
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {isGraded ? `Maîtrisé (+${ex.points} pts)` : `Valider (${ex.points} pts)`}
                  </button>
                </div>

                <div className="text-[13px] text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">Données : </span>
                  {ex.given.join(' · ')}
                </div>

                {ex.dataTable && (
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                          {ex.dataTable.headers.map((h, i) => (
                            <th key={i} className="px-3 py-2 font-semibold text-slate-700 whitespace-nowrap tabular-nums">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {ex.dataTable.rows.map((r, ri) => (
                          <tr key={ri}>
                            {r.map((cell, ci) => (
                              <td key={ci} className="px-3 py-2 text-slate-700 whitespace-nowrap tabular-nums">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {ex.schematicId && (
                  <div className="py-1">
                    <SchematicDiagram id={ex.schematicId} compact />
                  </div>
                )}

                <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed marker:font-medium marker:text-slate-500">
                  {ex.questions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ol>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSolutions((prev) => ({
                        ...prev,
                        [ex.id]: !prev[ex.id],
                      }))
                    }
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                      isOpen
                        ? 'bg-sky-700 text-white hover:bg-sky-800'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {isOpen ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                    {isOpen ? 'Masquer le corrigé' : 'Afficher le corrigé'}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="bg-slate-50/90 border-t border-slate-200 p-5 sm:p-6 flex flex-col gap-5">
                  <p className="text-xs font-semibold text-sky-900">
                    Corrigé type — {exam.id} · {ex.numberLabel}
                  </p>
                  {ex.graphId && <CourseGraph id={ex.graphId} />}
                  <div className="flex flex-col gap-4">
                    {ex.steps.map((step, sIdx) => (
                      <div key={sIdx} className="flex flex-col gap-2">
                        <h3 className="text-sm font-semibold text-slate-900">
                          {step.title}
                        </h3>
                        {step.lines?.map((l, lIdx) => (
                          <p
                            key={lIdx}
                            className="text-[13.5px] text-slate-700 leading-relaxed"
                          >
                            {l}
                          </p>
                        ))}
                        {step.formula && <FormulaBlock expression={step.formula} />}
                        {step.result && (
                          <p className="text-[13.5px] font-mono font-medium text-sky-900 bg-white border border-sky-200 rounded-lg px-3.5 py-2 overflow-x-auto">
                            {step.result}
                          </p>
                        )}
                        {step.note && (
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {step.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-950 font-medium">
                    Réponse finale : <span className="font-mono tabular-nums">{ex.finalAnswer}</span>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
