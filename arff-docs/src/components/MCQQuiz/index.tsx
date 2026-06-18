import React, { useEffect, useState } from 'react';
import {
  useSupabaseClient,
  fetchQuestionsByTopic,
} from '@site/src/lib/supabaseClient';
import type { AnsweredState, MCQQuizProps, Question } from './types';
import styles from './styles.module.css';

const PENALTY_FRACTION = 0.2;
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

interface Score {
  correct: number;
  skipped: number;
  wrong: number;
  rawPct: number;
  penalizedPct: number;
}

function calculateScore(questions: Question[], answers: AnsweredState[]): Score {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  answers.forEach((answer, index) => {
    if (answer.skipped) {
      skipped++;
    } else if (answer.selectedIndex === questions[index]?.correct_index) {
      correct++;
    } else {
      wrong++;
    }
  });

  const total = questions.length;
  const rawPct = total === 0 ? 0 : (correct / total) * 100;
  const penalizedPct = total === 0
    ? 0
    : Math.max(0, ((correct - wrong * PENALTY_FRACTION) / total) * 100);

  return { correct, skipped, wrong, rawPct, penalizedPct };
}

function DifficultyBadge({ difficulty }: { difficulty?: string }) {
  if (!difficulty) return null;
  const cls =
    difficulty === 'easy' ? styles.diffEasy :
    difficulty === 'hard' ? styles.diffHard :
    styles.diffMedium;
  return (
    <span className={`${styles.difficultyBadge} ${cls}`}>
      {difficulty}
    </span>
  );
}

export default function MCQQuiz({
  topic,
  questions: providedQuestions,
  allowPenaltyMode = true,
}: MCQQuizProps): React.JSX.Element {
  const supabase = useSupabaseClient();

  const [questions, setQuestions] = useState<Question[] | null>(
    providedQuestions?.length ? providedQuestions : null,
  );
  const [loadError, setLoadError]   = useState<string | null>(null);
  const [penaltyMode, setPenaltyMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers]   = useState<AnsweredState[]>([]);
  const [finished, setFinished] = useState(false);

  /* ── Fetch from Supabase if not provided inline ── */
  useEffect(() => {
    if (providedQuestions && providedQuestions.length > 0) return;
    if (!supabase) {
      setLoadError('Practice questions are unavailable in this environment.');
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const rows = await fetchQuestionsByTopic(supabase, topic);
        if (cancelled) return;
        if (rows.length === 0) {
          setLoadError('No practice questions found for this topic yet.');
          return;
        }
        setQuestions(
          rows.map((row) => ({
            id: row.id,
            question_text: row.question_text,
            options: row.options,
            correct_index: row.correct_index,
            explanation: row.explanation,
            icao_reference: row.icao_reference ?? undefined,
            caan_reference: row.caan_reference ?? undefined,
            difficulty: row.difficulty,
          })),
        );
      } catch (err) {
        if (!cancelled) {
          setLoadError('Failed to load practice questions. Please try again later.');
          console.error(err);
        }
      }
    })();
    return () => { cancelled = true; };
  }, [providedQuestions, supabase, topic]);

  /* ── Loading / error ── */
  if (loadError) {
    return <div className={styles.errorState} role="alert">{loadError}</div>;
  }
  if (!questions) {
    return (
      <div className={styles.loadState} role="status" aria-live="polite">
        Loading practice questions…
      </div>
    );
  }

  const total          = questions.length;
  const current        = questions[currentIndex];
  const currentAnswer  = answers[currentIndex];
  const hasAnswered    = Boolean(currentAnswer);
  const progressPct    = Math.round((currentIndex / total) * 100);

  /* ── Actions ── */
  function selectAnswer(optionIndex: number) {
    if (hasAnswered) return;
    const next = [...answers];
    next[currentIndex] = { selectedIndex: optionIndex, skipped: false };
    setAnswers(next);
  }

  function skipQuestion() {
    if (hasAnswered) return;
    const next = [...answers];
    next[currentIndex] = { selectedIndex: null, skipped: true };
    setAnswers(next);
  }

  function goNext() {
    if (currentIndex + 1 < total) setCurrentIndex(currentIndex + 1);
    else setFinished(true);
  }

  /* ════════════════════════════════
     RESULTS SCREEN
     ════════════════════════════════ */
  if (finished) {
    const { correct, skipped, wrong, rawPct, penalizedPct } = calculateScore(questions, answers);
    const finalPct = penaltyMode ? penalizedPct : rawPct;
    const passed   = finalPct >= 40;

    return (
      <div className={styles.quiz} role="region" aria-label="Quiz results">
        <div className={styles.progress}>
          <div className={styles.progressFill} style={{ width: '100%' }} />
        </div>
        <div className={styles.results}>
          <p className={styles.resultsLabel}>Quiz Complete</p>

          <p className={styles.resultsScore}>{finalPct.toFixed(1)}%</p>

          <p className={styles.resultsSubtitle}>
            {correct} of {total} correct
            {penaltyMode && ' · penalty mode applied'}
          </p>

          <span className={`${styles.resultsBadge} ${passed ? styles.badgePass : styles.badgeFail}`}>
            {passed ? '✓ Pass — ≥ 40%' : '✗ Below pass mark'}
          </span>

          <div className={styles.resultsBreakdown}>
            <div className={styles.breakdownItem}>
              <span className={styles.breakdownValue}>{correct}</span>
              <span className={styles.breakdownLabel}>Correct</span>
            </div>
            <div className={styles.breakdownItem}>
              <span className={styles.breakdownValue}>{wrong}</span>
              <span className={styles.breakdownLabel}>Wrong</span>
            </div>
            <div className={styles.breakdownItem}>
              <span className={styles.breakdownValue}>{skipped}</span>
              <span className={styles.breakdownLabel}>Skipped</span>
            </div>
            <div className={styles.breakdownItem}>
              <span className={styles.breakdownValue}>{total}</span>
              <span className={styles.breakdownLabel}>Total</span>
            </div>
          </div>

          <button
            type="button"
            className={styles.btnRetake}
            onClick={() => {
              setCurrentIndex(0);
              setAnswers([]);
              setFinished(false);
            }}
          >
            ↺ Retake quiz
          </button>
        </div>
      </div>
    );
  }

  /* ════════════════════════════════
     QUESTION SCREEN
     ════════════════════════════════ */
  const isCorrect = (i: number) => i === current.correct_index;
  const isSelected = (i: number) => currentAnswer?.selectedIndex === i;

  function optionClass(i: number): string {
    if (!hasAnswered) return styles.option;
    if (isCorrect(i))  return `${styles.option} ${styles.optionCorrect}`;
    if (isSelected(i)) return `${styles.option} ${styles.optionWrong}`;
    return `${styles.option} ${styles.optionDimmed}`;
  }

  const wasCorrect  = hasAnswered && !currentAnswer.skipped &&
                      currentAnswer.selectedIndex === current.correct_index;
  const wasSkipped  = hasAnswered && currentAnswer.skipped;
  const wasWrong    = hasAnswered && !currentAnswer.skipped && !wasCorrect;

  const explanationClass = wasCorrect
    ? `${styles.explanation} ${styles.explanationCorrect}`
    : wasSkipped
    ? `${styles.explanation} ${styles.explanationSkipped}`
    : `${styles.explanation} ${styles.explanationWrong}`;

  return (
    <div
      className={styles.quiz}
      role="region"
      aria-label={`Practice quiz: ${topic}`}
    >
      {/* Progress bar */}
      <div className={styles.progress} aria-hidden="true">
        <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
      </div>

      {/* Meta row */}
      <div className={styles.meta}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span className={styles.counter}>
            Question {currentIndex + 1} / {total}
          </span>
          <DifficultyBadge difficulty={current.difficulty} />
        </div>

        {allowPenaltyMode && (
          <label className={styles.penaltyToggle}>
            <input
              type="checkbox"
              checked={penaltyMode}
              onChange={(e) => setPenaltyMode(e.target.checked)}
              aria-describedby="penalty-desc"
            />
            CAAN Penalty Mode
          </label>
        )}
      </div>

      {/* Penalty banner */}
      {penaltyMode && (
        <p id="penalty-desc" className={styles.penaltyBanner}>
          <span>⚠</span>
          <span>
            Penalty mode active — each wrong answer deducts{' '}
            <strong>20%</strong> of a question's mark.
            Use <strong>Skip</strong> when unsure.
          </span>
        </p>
      )}

      {/* Question body */}
      <div className={styles.body}>
        <p className={styles.questionText}>{current.question_text}</p>

        <div className={styles.options} role="group" aria-label="Answer options">
          {current.options.map((option, i) => (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={isSelected(i)}
              disabled={hasAnswered}
              onClick={() => selectAnswer(i)}
              className={optionClass(i)}
            >
              <span className={styles.optionLetter}>{LETTERS[i]}</span>
              <span className={styles.optionText}>{option}</span>
              {hasAnswered && isCorrect(i) && (
                <span className={styles.optionIcon} aria-label="Correct">✓</span>
              )}
              {hasAnswered && isSelected(i) && !isCorrect(i) && (
                <span className={styles.optionIcon} aria-label="Incorrect">✗</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Skip button — only in penalty mode before answering */}
      {!hasAnswered && penaltyMode && (
        <div className={styles.actions}>
          <button type="button" className={styles.btnSkip} onClick={skipQuestion}>
            Skip question
          </button>
        </div>
      )}

      {/* Explanation box — shown after answering */}
      {hasAnswered && (
        <div className={explanationClass} role="status">
          <p className={styles.explanationVerdict}>
            <span className={
              wasCorrect  ? styles.verdictCorrect :
              wasSkipped  ? styles.verdictSkipped :
              styles.verdictWrong
            }>
              {wasCorrect ? '✓ Correct' : wasSkipped ? '— Skipped' : '✗ Incorrect'}
            </span>
          </p>

          {!wasSkipped && (
            <p className={styles.explanationText}>{current.explanation}</p>
          )}
          {wasSkipped && (
            <p className={styles.explanationText}>
              Question skipped — no mark deducted.
            </p>
          )}

          {(current.icao_reference || current.caan_reference) && (
            <div className={styles.refs}>
              {current.icao_reference && (
                <span className={styles.refChip}>{current.icao_reference}</span>
              )}
              {current.caan_reference && (
                <span className={styles.refChip}>{current.caan_reference}</span>
              )}
            </div>
          )}

          <button type="button" className={styles.btnNext} onClick={goNext}>
            {currentIndex + 1 < total ? 'Next Question →' : 'Finish Quiz →'}
          </button>
        </div>
      )}
    </div>
  );
}
