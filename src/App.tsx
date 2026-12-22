/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { NavTab, StudyProgress } from './types';
import { RESUME_CHAPTERS } from './data/resumeData';
import { SERIES_EXERCISES } from './data/seriesData';
import { EXAM_PAPERS } from './data/examsData';
import { ResumeView } from './components/ResumeView';
import { SeriesView } from './components/SeriesView';
import { ExamsView } from './components/ExamsView';
import { LabView } from './components/LabView';

const STORAGE_KEY = 'elnf1-study-progress-v1';

const EMPTY_PROGRESS: StudyProgress = {
  completedChapters: [],
  solvedExercises: [],
  gradedExamExercises: [],
};

function loadProgress(): StudyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      solvedExercises: Array.isArray(parsed.solvedExercises) ? parsed.solvedExercises : [],
      gradedExamExercises: Array.isArray(parsed.gradedExamExercises) ? parsed.gradedExamExercises : [],
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'resume', label: 'Résumé' },
  { id: 'series', label: 'Séries' },
  { id: 'exams', label: 'Examens' },
  { id: 'lab', label: 'Laboratoire' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('resume');
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());
  const [showProgress, setShowProgress] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleItem = (key: keyof StudyProgress, id: string) => {
    setProgress((prev) => {
      const exists = prev[key].includes(id);
      return {
        ...prev,
        [key]: exists ? prev[key].filter((item) => item !== id) : [...prev[key], id],
      };
    });
  };

  const totalExamExercises = EXAM_PAPERS.reduce(
    (sum, p) => sum + p.exercises.length,
    0
  );
  const totalItems =
    RESUME_CHAPTERS.length + SERIES_EXERCISES.length + totalExamExercises;
  const doneItems =
    progress.completedChapters.length +
    progress.solvedExercises.length +
    progress.gradedExamExercises.length;
  const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col">
      {/* Top Bar — 3 zones: Wordmark | Nav Links | Primary Action */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              setActiveTab('resume');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            ELNF-1 Studio
          </button>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                    active
                      ? 'border-sky-700 text-slate-900'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setShowProgress((v) => !v)}
              className="px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
            >
              Progression ({pct}%)
            </button>

            {showProgress && (
              <div
                role="dialog"
                aria-label="Votre progression"
                className="absolute right-0 mt-2 w-72 rounded-xl bg-white border border-slate-200 shadow-lg p-4 z-40"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-900">
                    Avancement global
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowProgress(false)}
                    aria-label="Fermer"
                    className="p-1 text-slate-400 hover:text-slate-700 rounded"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-sky-700 transition-all duration-200"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <dl className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-600">Chapitres lus</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      {progress.completedChapters.length}/{RESUME_CHAPTERS.length}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-600">Exercices résolus</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      {progress.solvedExercises.length}/{SERIES_EXERCISES.length}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-600">Exos d’examen validés</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      {progress.gradedExamExercises.length}/{totalExamExercises}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setProgress(EMPTY_PROGRESS)}
                  className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Réinitialiser
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile navigation row */}
        <nav
          className="md:hidden border-t border-slate-100 px-3 flex items-center justify-around bg-white"
          aria-label="Navigation mobile"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`py-2.5 px-2 text-xs font-medium whitespace-nowrap border-b-2 transition-colors ${
                  active
                    ? 'border-sky-700 text-sky-900'
                    : 'border-transparent text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'resume' && (
          <ResumeView
            completedChapters={progress.completedChapters}
            onToggleChapter={(id) => toggleItem('completedChapters', id)}
          />
        )}
        {activeTab === 'series' && (
          <SeriesView
            solvedExercises={progress.solvedExercises}
            onToggleExercise={(id) => toggleItem('solvedExercises', id)}
          />
        )}
        {activeTab === 'exams' && (
          <ExamsView
            gradedExamExercises={progress.gradedExamExercises}
            onToggleGraded={(id) => toggleItem('gradedExamExercises', id)}
          />
        )}
        {activeTab === 'lab' && <LabView />}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>ELNF-1 Studio · USTHB, FGE, Licence Télécom L2</span>
          <span>Progression enregistrée localement sur cet appareil</span>
        </div>
      </footer>
    </div>
  );
}
