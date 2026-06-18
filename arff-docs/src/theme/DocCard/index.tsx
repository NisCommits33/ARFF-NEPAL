import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {
  useDocById,
  findFirstSidebarItemLink,
} from '@docusaurus/plugin-content-docs/client';
import {usePluralForm} from '@docusaurus/theme-common';
import isInternalUrl from '@docusaurus/isInternalUrl';
import {translate} from '@docusaurus/Translate';
import type {Props} from '@theme/DocCard';
import type {
  PropSidebarItemCategory,
  PropSidebarItemLink,
} from '@docusaurus/plugin-content-docs';

import styles from './styles.module.css';

/* ── Inline SVG icons ── */

function IconDoc() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
      strokeLinecap="round" strokeLinejoin="round" width={18} height={18} aria-hidden>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="9" y1="13" x2="15" y2="13"/>
      <line x1="9" y1="17" x2="13" y2="17"/>
    </svg>
  );
}

function IconFolder() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
      strokeLinecap="round" strokeLinejoin="round" width={18} height={18} aria-hidden>
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
    </svg>
  );
}

function IconExternal() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
      strokeLinecap="round" strokeLinejoin="round" width={18} height={18} aria-hidden>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}

/* ── Plural helper ── */
function useCategoryItemsPlural() {
  const {selectMessage} = usePluralForm();
  return (count: number) =>
    selectMessage(
      count,
      translate(
        {
          message: '1 item|{count} items',
          id: 'theme.docs.DocCard.categoryDescription.plurals',
          description:
            'The default description for a category card in the generated index about how many items this category includes',
        },
        {count},
      ),
    );
}

/* ── Card shell ── */
function CardContainer({href, children, className}: {href: string; children: ReactNode; className?: string}): ReactNode {
  return (
    <Link href={href} className={clsx(styles.cardContainer, className)}>
      {children}
    </Link>
  );
}

/* ── Generic card layout ── */
function CardLayout({
  href,
  iconEl,
  iconClass,
  title,
  description,
  count,
  className,
  image,
}: {
  href: string;
  iconEl: ReactNode;
  iconClass?: string;
  title: string;
  description?: string;
  count?: string;
  className?: string;
  image?: string;
}): ReactNode {
  return (
    <CardContainer href={href} className={className}>
      {image && (
        <div className={styles.cardImageWrapper}>
          <img src={image} alt="" className={styles.cardImage} loading="lazy" />
        </div>
      )}
      <div className={clsx(styles.cardIcon, iconClass)} aria-hidden>
        {iconEl}
      </div>
      <h2 className={styles.cardTitle}>{title}</h2>
      {description && (
        <p className={styles.cardDescription}>{description}</p>
      )}
      {count && (
        <span className={styles.cardCount}>{count}</span>
      )}
      <span className={styles.cardCta} aria-hidden>Explore →</span>
    </CardContainer>
  );
}

/* ── Category card ── */
function CardCategory({item}: {item: PropSidebarItemCategory}): ReactNode {
  const href = findFirstSidebarItemLink(item);
  const categoryItemsPlural = useCategoryItemsPlural();

  if (!href) return null;

  return (
    <CardLayout
      className={item.className}
      href={href}
      iconEl={<IconFolder />}
      iconClass={styles.cardIconCategory}
      title={item.label}
      description={item.description}
      count={categoryItemsPlural(item.items.length)}
      image={item.customProps?.image as string | undefined}
    />
  );
}

/* ── Link card ── */
function CardLink({item}: {item: PropSidebarItemLink}): ReactNode {
  const isExternal = !isInternalUrl(item.href);
  const doc = useDocById(item.docId ?? undefined);
  return (
    <CardLayout
      className={item.className}
      href={item.href}
      iconEl={isExternal ? <IconExternal /> : <IconDoc />}
      iconClass={isExternal ? styles.cardIconExternal : undefined}
      title={item.label}
      description={item.description ?? doc?.description}
      image={item.customProps?.image as string | undefined}
    />
  );
}

/* ── Default export ── */
export default function DocCard({item}: Props): ReactNode {
  switch (item.type) {
    case 'link':
      return <CardLink item={item} />;
    case 'category':
      return <CardCategory item={item} />;
    default:
      throw new Error(`unknown item type ${JSON.stringify(item)}`);
  }
}
