import React, { useState } from 'react';
import styles from './styles.module.css';

export interface QuickReferenceRow {
  label: string;
  value: string;
  note?: string;
}

export interface QuickReferenceProps {
  title: string;
  rows: QuickReferenceRow[];
}

export default function QuickReference({ title, rows }: QuickReferenceProps): React.JSX.Element {
  const [collapsed, setCollapsed] = useState(true);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  async function copyValue(value: string, index: number) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch {
      // Clipboard API unavailable — silently ignore
    }
  }

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.header}
        onClick={() => setCollapsed((prev) => !prev)}
        aria-expanded={!collapsed}
        aria-controls={`qr-${title}`}
      >
        <span className={styles.title}>{title}</span>
        <span className={styles.toggle} aria-hidden="true">
          {collapsed ? '+' : '−'}
        </span>
      </button>

      <div id={`qr-${title}`} className={`${styles.body} ${collapsed ? styles.collapsedBody : ''}`}>
        <table className={styles.table}>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label}>
                <th scope="row" className={styles.label}>
                  {row.label}
                </th>
                <td className={styles.value}>
                  <span className={styles.valueText}>{row.value}</span>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={() => copyValue(row.value, i)}
                    aria-label={`Copy value for ${row.label}`}
                  >
                    {copiedIndex === i ? 'Copied' : 'Copy'}
                  </button>
                  {row.note && <div className={styles.note}>{row.note}</div>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
