import React from 'react';
import Layout from '@theme/Layout';
import ContributorCard from '@site/src/components/ContributorCard';
import styles from './contribute.module.css';

export default function Contribute(): React.JSX.Element {
  return (
    <Layout
      title="Contribute"
      description="How to contribute to the ARFF Knowledge Base — corrections, new content, translations, and practice questions."
    >
      <main className={styles.main}>
        <h1 className={styles.title}>Contribute to the ARFF Knowledge Base</h1>
        <p className={styles.intro}>
          This project is open source and maintained by the ARFF community. Whether you&apos;re an
          active firefighter, instructor, or aviation safety enthusiast, your knowledge helps keep
          this reference accurate and current.
        </p>

        <h2 className={styles.heading}>Ways to contribute</h2>
        <ul className={styles.list}>
          <li>
            <strong>Fix errors:</strong> Open a pull request or file an issue on{' '}
            <a href="https://github.com/arff-nepal/arff-docs">GitHub</a> for any technical
            inaccuracy.
          </li>
          <li>
            <strong>Add content:</strong> Write new reference pages following the existing MDX
            template (frontmatter, Quick Reference table, ≥4 practice questions).
          </li>
          <li>
            <strong>Contribute MCQs:</strong> Submit practice questions with explanations and
            ICAO/CAAN references via the <code>questions</code> table or a content PR.
          </li>
          <li>
            <strong>Translate:</strong> Help prepare a reviewed Nepali localisation before the
            locale is enabled publicly.
          </li>
          <li>
            <strong>Non-technical edits:</strong> Use GitHub&apos;s web editor to propose focused
            MDX corrections without a local development setup.
          </li>
        </ul>

        <h2 className={styles.heading}>Content guidelines</h2>
        <ul className={styles.list}>
          <li>Cite ICAO Annex 14 (9th edition) chapter/section and CAAN regulations where applicable.</li>
          <li>Use Docusaurus admonitions (tip, info, warning, danger) consistently.</li>
          <li>Every reference page needs a Quick Reference table and at least 4 MCQs.</li>
          <li>Use sentence-case headings and professional English.</li>
        </ul>

        <h2 className={styles.maintainersHeading}>Maintainers</h2>
        <div className={styles.maintainers}>
          <ContributorCard
            name="ARFF Nepal Community"
            role="Maintainers"
            description="Volunteer aviation rescue and firefighting professionals reviewing and curating content."
            githubUrl="https://github.com/arff-nepal"
          />
        </div>
      </main>
    </Layout>
  );
}
