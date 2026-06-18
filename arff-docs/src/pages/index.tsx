import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

/* ── Inline SVG icons ────────────────────────────────────────────────────── */

function IconFlame() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={20} height={20} aria-hidden>
      <path d="M12 2c1 3.5-2.5 5-2 8.5a4 4 0 0 0 8 0c0-1.5-1-2.5-1-2.5 1 4-1.5 6-3.5 6s-4.5-2-4.5-5.5c0-3.5 3-5 3-6.5Z"/>
    </svg>
  );
}

function IconAircraft() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={20} height={20} aria-hidden>
      <path d="M21 16l-6-2-3-6-1.5 5.5L7 13l-3 2 4 1 1 3 2-1 1-3 3 1z"/>
      <path d="M3 7l2 2M19 5l-3 3"/>
    </svg>
  );
}

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={20} height={20} aria-hidden>
      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z"/>
      <path d="M9 12l2 2 4-4"/>
    </svg>
  );
}

function IconRadio() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={20} height={20} aria-hidden>
      <rect x="2" y="11" width="20" height="11" rx="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      <circle cx="12" cy="16" r="1" fill="currentColor"/>
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={20} height={20} aria-hidden>
      <circle cx="12" cy="12" r="9"/>
      <path d="M2 12h20M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>
    </svg>
  );
}

function IconClipboard() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={20} height={20} aria-hidden>
      <rect x="8" y="2" width="8" height="4" rx="1"/>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
      <path d="M9 12h6M9 16h4"/>
    </svg>
  );
}

function IconBook() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={20} height={20} aria-hidden>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>
  );
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={20} height={20} aria-hidden>
      <circle cx="12" cy="12" r="9"/>
      <path d="M8 12l3 3 5-5"/>
    </svg>
  );
}

function IconContribute() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={20} height={20} aria-hidden>
      <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
      <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/>
    </svg>
  );
}

function IconClock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={20} height={20} aria-hidden>
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3 3"/>
    </svg>
  );
}

/* ── Data ────────────────────────────────────────────────────────────────── */

const stats = [
  { label: 'Topic areas',        value: '6'    },
  { label: 'Reference pages',    value: '28'   },
  { label: 'Practice questions', value: '180+' },
  { label: 'License',            value: 'MIT'  },
];

const features = [
  {
    icon: <IconBook />,
    color: '#3F84D6',
    title: 'Exam-Ready Content',
    description:
      'Built around ICAO Annex 14 and CAAN regulations. Every page carries exam tips and the standard it maps to.',
  },
  {
    icon: <IconCheck />,
    color: '#E8593C',
    title: 'Penalty-Mode MCQs',
    description:
      'Simulate the CAAN Level 5 exam format with a −20% wrong-answer penalty — exactly how the real test scores.',
  },
  {
    icon: <IconContribute />,
    color: '#2FA66E',
    title: 'Open & Contributable',
    description:
      'MIT licensed. Submit corrections, add questions, or translate to your local language via GitHub.',
  },
  {
    icon: <IconClock />,
    color: '#D9952B',
    title: 'ICAO Versioned',
    description:
      'Every page carries a last-reviewed date and the Annex amendment it was checked against.',
  },
];

const topics = [
  {
    tag: 'CORE',   tagColor: '#3F84D6',
    icon: <IconFlame />,
    title: 'ARFF Fundamentals',
    description: 'Fire behaviour, extinguishing agents, vehicles, rescue equipment and foam operations.',
    pages: '6 pages',
    href: '/docs/arff/fire-behaviour',
  },
  {
    tag: 'CORE',   tagColor: '#3F84D6',
    icon: <IconAircraft />,
    title: 'Aircraft Systems',
    description: 'Fuel, hydraulic, electrical and propulsion systems, aircraft categories and hazmat.',
    pages: '6 pages',
    href: '/docs/aircraft-systems/fuel-systems',
  },
  {
    tag: 'ICAO',   tagColor: '#2FA66E',
    icon: <IconShield />,
    title: 'Regulations & Standards',
    description: 'ICAO Annex 14, CAAN regulations, RFF categories, certification and response times.',
    pages: '6 pages',
    href: '/docs/regulations/icao-annex-14',
  },
  {
    tag: 'OPS',    tagColor: '#D9952B',
    icon: <IconRadio />,
    title: 'Operations & Procedures',
    description: 'Emergency procedures, incident command, airside safety, comms, medical and PPE.',
    pages: '6 pages',
    href: '/docs/operations/emergency-procedures',
  },
  {
    tag: 'NEPAL',  tagColor: '#E8593C',
    icon: <IconGlobe />,
    title: 'General Knowledge',
    description: 'Nepal-specific ARFF context, CAAN structure, and aviation safety culture.',
    pages: '3 pages',
    href: '/docs/general-knowledge/caan-structure',
  },
  {
    tag: 'MCQ',    tagColor: '#8B5CF6',
    icon: <IconClipboard />,
    title: 'Exam Prep',
    description: 'Practice MCQs and CAAN Level 5 past papers to test your readiness under real conditions.',
    pages: '4+ pages',
    href: '/exam-prep/mcq/arff-mcq',
  },
];

/* ── Page ────────────────────────────────────────────────────────────────── */

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Home"
      description="The open reference for Aviation Rescue & Firefighting professionals — comprehensive, exam-ready documentation built around ICAO Annex 14 and CAAN regulations."
    >
      {/* ══════════════ HERO ══════════════ */}
      <div className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Open Reference · Aviation Rescue &amp; Firefighting
          </p>
          <h1 className={styles.heroTitle}>
            The knowledge base for{' '}
            <span className={styles.accent}>ARFF professionals</span>
          </h1>
          <p className={styles.heroLead}>
            Comprehensive, exam-ready documentation built by practitioners — aligned to ICAO
            Annex&nbsp;14 and CAAN regulations, open-source and free to use.
          </p>
          <div className={styles.heroCtas}>
            <Link to="/docs/arff/fire-behaviour" className={styles.btnPrimary}>
              Browse Docs →
            </Link>
            <Link to="/exam-prep/mcq/arff-mcq" className={styles.btnOutline}>
              Start Exam Prep →
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div className={styles.statsBar}>
          <div className={styles.statsInner}>
            {stats.map((s) => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════ FEATURES ══════════════ */}
      <div className={styles.section}>
        <div className={styles.sectionInner}>
          <p className={styles.sectionEyebrow}>Why ARFF Knowledge Base</p>
          <h2 className={styles.sectionTitle}>
            Built for the real exam. Built for the real job.
          </h2>
          <div className={styles.featureGrid}>
            {features.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                {/* Illustration */}
                <div
                  className={styles.featureIcon}
                  style={{
                    color: f.color,
                    background: `color-mix(in srgb, ${f.color} 13%, transparent)`,
                  }}
                >
                  {f.icon}
                </div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════ TOPIC GRID ══════════════ */}
      <div className={styles.section}>
        <div className={styles.sectionInner}>
          <p className={styles.sectionEyebrow}>Knowledge Areas</p>
          <h2 className={styles.sectionTitle}>Explore the knowledge base</h2>
          <div className={styles.topicGrid}>
            {topics.map((t) => (
              <Link key={t.title} to={t.href} className={styles.topicCard}>
                {/* Card top: icon + tag + page count */}
                <div className={styles.topicCardTop}>
                  <div
                    className={styles.topicIcon}
                    style={{
                      color: t.tagColor,
                      background: `color-mix(in srgb, ${t.tagColor} 13%, transparent)`,
                    }}
                  >
                    {t.icon}
                  </div>
                  <div className={styles.topicMeta}>
                    <span
                      className={styles.topicTag}
                      style={{
                        color:       t.tagColor,
                        background:  `color-mix(in srgb, ${t.tagColor} 13%, transparent)`,
                        borderColor: `color-mix(in srgb, ${t.tagColor} 30%, transparent)`,
                      }}
                    >
                      {t.tag}
                    </span>
                    <span className={styles.topicPages}>{t.pages}</span>
                  </div>
                </div>

                <h3 className={styles.topicTitle}>{t.title}</h3>
                <p className={styles.topicDesc}>{t.description}</p>
                <span className={styles.topicCta}>Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════ CTA ══════════════ */}
      <div className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <p className={styles.ctaEyebrow}>Open Source</p>
          <h2 className={styles.ctaTitle}>Found an error? Know something we missed?</h2>
          <p className={styles.ctaLead}>
            This project is built and maintained by the ARFF community. Contributions of all
            kinds are welcome — corrections, new questions, translations, or feedback.
          </p>
          <div className={styles.ctaBtns}>
            <Link to="/contribute" className={styles.btnPrimary}>
              Contribution guide →
            </Link>
            <a href="https://github.com/arff-nepal/arff-docs" className={styles.btnOutlineDark}>
              View on GitHub →
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}
