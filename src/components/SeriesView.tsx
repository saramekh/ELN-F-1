import { useMemo, useState } from 'react';
import { Check, Eye, EyeOff, Search } from 'lucide-react';
import { SERIE_GROUPS, SERIES_EXERCISES } from '../data/seriesData';
import { FormulaBlock } from './MathFormula';
import { SchematicDiagram } from './Schematics';
import { CourseGraph } from './Graphs';

interface SeriesViewProps {
  solvedExercises: string[];
  onToggleExercise: (id: string) => void;
}

export function SeriesView({ solvedExercises, onToggleExercise }: SeriesViewProps) {
  const [selectedSerie, setSelectedSerie] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({
    's1-ex10': true,
  });

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERIES_EXERCISES.filter((ex) => {
      if (selectedSerie !== 'all' && ex.serieId !== selectedSerie) return false;
      if (!q) return true;
      return (
        ex.title.toLowerCase().includes(q) ||
        ex.topic.toLowerCase().includes(q) ||
        ex.numberLabel.toLowerCase().includes(q) ||
        ex.finalAnswer.toLowerCase().includes(q) ||
        ex.questions.some((qs) => qs.toLowerCase().includes(q))
      );
    });
  }, [selectedSerie, searchQuery]);

  const allVisibleOpen =
    filtered.length > 0 && filtered.every((ex) => openSolutions[ex.id]);

  const toggleAllVisible = () => {
    setOpenSolutions((prev) => {
      const next = { ...prev };
      filtered.forEach((ex) => {
        next[ex.id] = !allVisibleOpen;
      });
      return next;
    });
  };

  const activeGroup = SERIE_GROUPS.find((g) => g.id === selectedSerie);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="mb-6 pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-medium text-slate-500">
            5 séries de TD · {SERIES_EXERCISES.length} exercices corrigés · {solvedExercises.length} résolus
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Séries &amp; solutions
          </h1>
        </div>
        <button
          type="button"
          onClick={toggleAllVisible}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
        >
          {allVisibleOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {allVisibleOpen ? 'Tout masquer' : 'Tout afficher'}
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-slate-200/60 rounded-lg overflow-x-auto">
          <button
            type="button"
            onClick={() => setSelectedSerie('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
              selectedSerie === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Toutes ({SERIES_EXERCISES.length})
          </button>
          {SERIE_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedSerie(g.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                selectedSerie === g.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {g.shortLabel}
            </button>
          ))}
        </div>

        <label className="relative flex items-center w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher (ex. Zener, Thévenin, CC)..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/15"
          />
        </label>
      </div>

      {activeGroup && (
        <div className="mb-6 rounded-lg bg-slate-100/80 border border-slate-200 px-4 py-3">
          <h2 className="text-sm font-semibold text-slate-900">{activeGroup.title}</h2>
          <p className="text-xs text-slate-600 mt-0.5">{activeGroup.subtitle}</p>
        </div>
      )}

      {/* Exercises List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl bg-white border border-slate-200 p-10 text-center">
          <p className="text-sm text-slate-600">
            Aucun exercice ne correspond à votre recherche.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSerie('all');
              setSearchQuery('');
            }}
            className="mt-3 px-4 py-2 text-xs font-medium text-sky-800 hover:bg-sky-50 rounded-lg"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {filtered.map((ex) => {
            const group = SERIE_GROUPS.find((g) => g.id === ex.serieId);
            const isOpen = !!openSolutions[ex.id];
            const isSolved = solvedExercises.includes(ex.id);
            return (
              <article
                key={ex.id}
                className="rounded-xl bg-white border border-slate-200 overflow-hidden"
              >
                <div className="p-5 sm:p-6 flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex flex-col gap-1 min-w-0">
                      <p className="text-xs text-slate-500">
                        {group?.shortLabel} · {ex.numberLabel} · {ex.topic}
                      </p>
                      <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                        {ex.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleExercise(ex.id)}
                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isSolved
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      {isSolved ? 'Résolu' : 'À faire'}
                    </button>
                  </div>

                  {/* Given values */}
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

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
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
                      {isOpen ? 'Masquer la solution' : 'Afficher la solution'}
                    </button>
                    {!isOpen && (
                      <span className="text-xs text-slate-400">
                        Essayez d’abord sur brouillon avant d’ouvrir le corrigé.
                      </span>
                    )}
                  </div>
                </div>

                {/* Expanded Solution */}
                {isOpen && (
                  <div className="bg-slate-50/90 border-t border-slate-200 p-5 sm:p-6 flex flex-col gap-5">
                    <p className="text-xs font-semibold text-sky-900">
                      Correction détaillée — {ex.numberLabel}
                    </p>
                    {ex.graphId && <CourseGraph id={ex.graphId} />}
                    <div className="flex flex-col gap-4">
                      {ex.steps.map((step, sIdx) => (
                        <div key={sIdx} className="flex flex-col gap-2">
                          <h4 className="text-sm font-semibold text-slate-900">
                            {step.title}
                          </h4>
                          {step.lines?.map((line, lIdx) => (
                            <p
                              key={lIdx}
                              className="text-[13.5px] text-slate-700 leading-relaxed"
                            >
                              {line}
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
                      Résultat final : <span className="font-mono tabular-nums">{ex.finalAnswer}</span>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
