import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

export interface QuestionDifficulty {
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuestionRow {
  id: string;
  topic: string;
  section: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question_text: string;
  options: string[];
  correct_index: number;
  explanation: string;
  icao_reference: string | null;
  caan_reference: string | null;
}

export interface QuizAttemptInsert {
  user_id?: string | null;
  session_id: string;
  topic: string;
  questions_attempted: number;
  correct_answers: number;
  score_percentage: number;
  penalty_applied: boolean;
}

let cachedClient: SupabaseClient | null = null;

export function useSupabaseClient(): SupabaseClient | null {
  const { siteConfig } = useDocusaurusContext();

  if (!ExecutionEnvironment.canUseDOM) {
    return null;
  }

  if (cachedClient) {
    return cachedClient;
  }

  const { supabaseUrl, supabaseAnonKey } = siteConfig.customFields as {
    supabaseUrl: string;
    supabaseAnonKey: string;
  };

  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }

  cachedClient = createClient(supabaseUrl, supabaseAnonKey);
  return cachedClient;
}

export async function fetchQuestionsByTopic(
  client: SupabaseClient,
  topic: string,
): Promise<QuestionRow[]> {
  const { data, error } = await client
    .from('questions')
    .select('*')
    .eq('topic', topic)
    .eq('is_active', true);

  if (error) {
    throw error;
  }

  return (data ?? []) as QuestionRow[];
}

export async function recordQuizAttempt(
  client: SupabaseClient,
  attempt: QuizAttemptInsert,
): Promise<void> {
  const { error } = await client.from('quiz_attempts').insert(attempt);

  if (error) {
    throw error;
  }
}
