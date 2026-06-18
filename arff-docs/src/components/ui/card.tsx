import React from 'react';
import clsx from 'clsx';
import styles from './card.module.css';

/* ─── Card ─────────────────────────────────────────────────────────────────── */

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 'default' = surface bg + border  |  'accent' = orange left-border  |  'ghost' = no bg */
  variant?: 'default' | 'accent' | 'ghost';
  /** Optional top image / illustration slot */
  image?: React.ReactNode;
}

export function Card({
  className,
  variant = 'default',
  image,
  children,
  ...props
}: CardProps): React.JSX.Element {
  const cls = clsx(
    styles.card,
    variant === 'accent' && styles.cardAccent,
    variant === 'ghost'  && styles.cardGhost,
    className,
  );

  const inner = (
    <>
      {image && <div className={styles.imageSlot}>{image}</div>}
      <div className={styles.cardBody}>{children}</div>
    </>
  );

  return (
    <div className={cls} {...props}>
      {inner}
    </div>
  );
}

/* ─── CardImage ─────────────────────────────────────────────────────────────── */

export interface CardImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Aspect ratio wrapper — e.g. '16/9' | '4/3' | '1/1' */
  aspectRatio?: string;
}

export function CardImage({ aspectRatio = '16/9', alt = '', className, ...props }: CardImageProps): React.JSX.Element {
  return (
    <div
      className={styles.cardImageWrap}
      style={{ aspectRatio }}
    >
      <img alt={alt} className={clsx(styles.cardImg, className)} {...props} />
    </div>
  );
}

/* ─── CardIllustration (inline SVG icon in a tinted square) ────────────────── */

export interface CardIllustrationProps {
  children: React.ReactNode;   // SVG element
  color?: string;              // hex — defaults to arff-orange
  size?: number;               // icon box size in px
}

export function CardIllustration({ children, color = '#E8593C', size = 40 }: CardIllustrationProps): React.JSX.Element {
  return (
    <div
      className={styles.illustration}
      style={{
        width:  size,
        height: size,
        background: `color-mix(in srgb, ${color} 13%, transparent)`,
        color,
      }}
    >
      {children}
    </div>
  );
}

/* ─── CardBadge ─────────────────────────────────────────────────────────────── */

export interface CardBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: string;
}

export function CardBadge({ color = '#E8593C', className, style, children, ...props }: CardBadgeProps): React.JSX.Element {
  return (
    <span
      className={clsx(styles.badge, className)}
      style={{
        color,
        background: `color-mix(in srgb, ${color} 13%, transparent)`,
        borderColor: `color-mix(in srgb, ${color} 30%, transparent)`,
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  );
}

/* ─── CardTitle ─────────────────────────────────────────────────────────────── */

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>): React.JSX.Element {
  return <h3 className={clsx(styles.cardTitle, className)} {...props} />;
}

/* ─── CardDescription ───────────────────────────────────────────────────────── */

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>): React.JSX.Element {
  return <p className={clsx(styles.cardDescription, className)} {...props} />;
}

/* ─── CardFooter ─────────────────────────────────────────────────────────────── */

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
  return <div className={clsx(styles.cardFooter, className)} {...props} />;
}
