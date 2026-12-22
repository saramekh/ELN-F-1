import { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { RESUME_CHAPTERS } from '../data/resumeData';
import { FormulaBlock } from './MathFormula';
import { SchematicDiagram } from './Schematics';
import { CourseGraph } from './Graphs';

interface ResumeViewProps {
  completedChapters: string[];
  onToggleChapter: (id: string) => void;
}

export function ResumeView({ completedChapters, onToggleChapter }: ResumeViewProps) {
  const [activeId, setActiveId] = useState(RESUME_CHAPTERS[0].id);
  const activeChapter =
    RESUME_CHAPTERS.find((c) => c.id === activeId) ?? RESUME_CHAPTERS[0];
  const isDone = completedChapters.includes(activeChapter.id);
  const activeIndex = RESUME_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
  const nextChapter = RESUME_CHAPTERS[activeIndex + 1];

  const renderDiagram = (id?: string) => {
    if (!id) return null;
    if (id === 'rectifier-waves' || id === 'dcs-bjt') {
      return <CourseGraph id={id} />;
    }
    return <SchematicDiagram id={id} />;
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="mb-8 pb-6 border-b border-slate-200 flex flex-col gap-2">
        <p className="text-xs font-medium text-slate-500">
          USTHB · FGE · Licence Télécom L2 · Prof. Mohamed Debyeche · 2026/2027
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Résumé du cours
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 max-w-2xl leading-relaxed">
          Synthèse structurée des sept chapitres du programme d’Électronique Fondamentale 1, avec formules clés, schémas vectoriels et tableaux comparatifs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-8 items-start">
        {/* Chapter Index */}
        <aside className="lg:sticky lg:top-20 rounded-xl bg-white border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-900">Sommaire</span>
            <span className="text-xs text-slate-500 tabular-nums">
              {completedChapters.length}/{RESUME_CHAPTERS.length} lus
            </span>
          </div>
          <nav className="divide-y divide-slate-100" aria-label="Chapitres du cours">
            {RESUME_CHAPTERS.map((chapter) => {
              const selected = chapter.id === activeChapter.id;
              const done = completedChapters.includes(chapter.id);
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    setActiveId(chapter.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-700 ${
                    selected
                      ? 'bg-sky-50/70 text-sky-900'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums mt-0.5 shrink-0 ${
                      selected ? 'text-sky-700 font-semibold' : 'text-slate-400'
                    }`}
                  >
                    {chapter.number}
                  </span>
                  <span className="text-[13px] font-medium leading-snug flex-1 min-w-0">
                    {chapter.title}
                  </span>
                  {done && (
                    <Check
                      className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                      aria-label="Chapitre terminé"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Chapter Body */}
        <article className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex flex-col gap-1.5">
              <p className="text-xs text-slate-500">
                Chapitre {activeChapter.number} · {activeChapter.sourceLabel}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                {activeChapter.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeChapter.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleChapter(activeChapter.id)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                isDone
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              {isDone ? 'Chapitre lu' : 'Marquer comme lu'}
            </button>
          </div>

          <div className="flex flex-col gap-9">
            {activeChapter.sections.map((section, idx) => (
              <section key={idx} className="flex flex-col gap-4">
                <h3 className="text-base sm:text-[17px] font-semibold text-slate-900">
                  {section.title}
                </h3>

                {section.body &&
                  section.body.map((p, i) => (
                    <p
                      key={i}
                      className="text-sm sm:text-[15px] text-slate-700 leading-[1.68] max-w-[70ch]"
                    >
                      {p}
                    </p>
                  ))}

                {section.diagramId && (
                  <div className="py-1">{renderDiagram(section.diagramId)}</div>
                )}

                {section.bullets && (
                  <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-[70ch] list-disc pl-5 marker:text-sky-700">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.formulas && (
                  <div className="grid grid-cols-1 gap-3">
                    {section.formulas.map((f, i) => (
                      <FormulaBlock
                        key={i}
                        label={f.label}
                        expression={f.expression}
                        note={f.note}
                      />
                    ))}
                  </div>
                )}

                {section.table && (
                  <div className="flex flex-col gap-2">
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200">
                            {section.table.headers.map((h, i) => (
                              <th
                                key={i}
                                className="px-4 py-2.5 text-xs font-semibold text-slate-700 whitespace-nowrap"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-slate-50/70">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-2.5 text-[13px] leading-snug align-top ${
                                    cIdx === 0
                                      ? 'font-medium text-slate-900 whitespace-nowrap'
                                      : 'text-slate-700 tabular-nums'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {section.table.caption && (
                      <p className="text-xs text-slate-500">{section.table.caption}</p>
                    )}
                  </div>
                )}

                {section.tip && (
                  <div className="rounded-lg bg-sky-50/70 border border-sky-200/80 px-4 py-3 text-[13.5px] text-sky-950 leading-relaxed">
                    <span className="font-semibold">À retenir : </span>
                    {section.tip}
                  </div>
                )}
              </section>
            ))}
          </div>

          {nextChapter && (
            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setActiveId(nextChapter.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-sky-800 hover:bg-sky-50 transition-colors whitespace-nowrap"
              >
                Suivant : {nextChapter.number}. {nextChapter.title}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
