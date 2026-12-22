export type NavTab = 'resume' | 'series' | 'exams' | 'lab';

export interface FormulaItem {
  label: string;
  expression: string;
  note?: string;
}

export interface KeyTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ChapterSection {
  title: string;
  body?: string[];
  bullets?: string[];
  formulas?: FormulaItem[];
  table?: KeyTable;
  diagramId?: string;
  tip?: string;
}

export interface ResumeChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  sourceLabel: string;
  sections: ChapterSection[];
}

export interface SolutionStep {
  title: string;
  lines?: string[];
  formula?: string;
  result?: string;
  note?: string;
}

export interface ExerciseItem {
  id: string;
  serieId: 's1' | 's31' | 's32' | 's41' | 's42';
  numberLabel: string;
  title: string;
  topic: string;
  given: string[];
  questions: string[];
  schematicId?: string;
  graphId?: string;
  dataTable?: KeyTable;
  steps: SolutionStep[];
  finalAnswer: string;
  note?: string;
}

export interface SerieGroup {
  id: 's1' | 's31' | 's32' | 's41' | 's42';
  shortLabel: string;
  title: string;
  subtitle: string;
  exerciseCount: number;
}

export interface ExamExercise {
  id: string;
  numberLabel: string;
  title: string;
  points: number;
  given: string[];
  questions: string[];
  schematicId?: string;
  graphId?: string;
  dataTable?: KeyTable;
  steps: SolutionStep[];
  finalAnswer: string;
}

export interface ExamPaper {
  id: '2024' | '2025';
  title: string;
  date: string;
  duration: string;
  scaleLabel: string;
  exercises: ExamExercise[];
}

export interface StudyProgress {
  completedChapters: string[];
  solvedExercises: string[];
  gradedExamExercises: string[];
}
