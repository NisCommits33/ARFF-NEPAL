import React, { useState } from 'react';
import styles from './styles.module.css';

export interface FlashcardProps {
  term: string;
  definition: string;
  reference?: string;
}

export default function Flashcard({ term, definition, reference }: FlashcardProps): React.JSX.Element {
  const [flipped, setFlipped] = useState(false);

  function toggle() {
    setFlipped((prev) => !prev);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  }

  return (
    <div
      className={styles.scene}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={flipped ? `Definition: ${definition}` : `Term: ${term}. Press to reveal definition.`}
      onClick={toggle}
      onKeyDown={handleKeyDown}
    >
      <div className={`${styles.card} ${flipped ? styles.flipped : ''}`}>
        <div className={`${styles.face} ${styles.front}`}>
          <span className={styles.label}>Term</span>
          <p className={styles.term}>{term}</p>
        </div>
        <div className={`${styles.face} ${styles.back}`}>
          <span className={styles.label}>Definition</span>
          <p className={styles.definition}>{definition}</p>
          {reference && <p className={styles.reference}>Ref: {reference}</p>}
        </div>
      </div>
    </div>
  );
}
