import React from 'react';
import { Card, CardBadge, CardTitle, CardDescription, CardFooter } from '@site/src/components/ui/card';
import styles from './styles.module.css';

export interface ContributorCardProps {
  name: string;
  role: string;
  description: string;
  githubUrl?: string;
  avatarUrl?: string;
}

/* Derive initials from name — "ARFF Nepal Community" → "AN" */
function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

/* Deterministic hue from name string */
function nameHue(name: string): number {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return h;
}

export default function ContributorCard({
  name,
  role,
  description,
  githubUrl,
  avatarUrl,
}: ContributorCardProps): React.JSX.Element {
  const hue  = nameHue(name);
  const init = initials(name);

  return (
    <Card variant="default" className={styles.card}>
      {/* ── Header row: avatar + name + role ── */}
      <div className={styles.header}>
        {/* Avatar */}
        <div
          className={styles.avatar}
          style={{
            background: `hsl(${hue}, 52%, 28%)`,
            border:     `2px solid hsl(${hue}, 52%, 42%)`,
          }}
          aria-hidden="true"
        >
          {avatarUrl
            ? <img src={avatarUrl} alt={name} className={styles.avatarImg} />
            : <span className={styles.avatarInitials}>{init}</span>
          }
        </div>

        {/* Name + role */}
        <div className={styles.nameBlock}>
          <CardTitle className={styles.name}>{name}</CardTitle>
          <CardBadge color="#E8593C" className={styles.roleBadge}>{role}</CardBadge>
        </div>

        {/* GitHub icon (top-right) */}
        {githubUrl && (
          <a
            href={githubUrl}
            className={styles.ghIcon}
            aria-label={`${name} on GitHub`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon />
          </a>
        )}
      </div>

      {/* Divider */}
      <div className={styles.divider} />

      {/* Description */}
      <div className={styles.body}>
        <CardDescription>{description}</CardDescription>
      </div>

      {/* Footer */}
      {githubUrl && (
        <CardFooter>
          <a
            href={githubUrl}
            className={styles.ghLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon size={13} />
            View on GitHub →
          </a>
        </CardFooter>
      )}
    </Card>
  );
}

/* Inline GitHub SVG — no external dependency */
function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
