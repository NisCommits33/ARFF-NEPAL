export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  question_text: string;
  options: string[];
  correct_index: number;
  explanation: string;
  icao_reference?: string;
  caan_reference?: string;
  difficulty?: Difficulty;
}

export interface MCQQuizProps {
  /** Topic identifier, used for Supabase lookup and quiz_attempts logging */
  topic: string;
  /** Inline questions. If omitted, the component fetches by topic from Supabase. */
  questions?: Question[];
  /** Show the CAAN penalty-mode toggle (default: true) */
  allowPenaltyMode?: boolean;
}

export interface AnsweredState {
  selectedIndex: number | null;
  skipped: boolean;
}
