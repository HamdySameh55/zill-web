import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import { Icon, type IconName } from './Icon';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'smallPrimary' | 'smallSecondary';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const sizeClass = variant.startsWith('small') ? 'btn--sm' : 'btn--md';
  return (
    <button
      type={type}
      className={`btn btn--${variant} ${sizeClass} ${fullWidth ? 'btn--full' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  helper?: string;
}

export function Field({ label, helper, className = '', ...rest }: FieldProps) {
  return (
    <label className={`field ${className}`.trim()}>
      <span className="field__label">{label}</span>
      <input className="field__input" {...rest} />
      {helper && <span className="field__helper">{helper}</span>}
    </label>
  );
}

export function Avatar({
  initials,
  size = 36,
}: {
  initials: string;
  size?: number;
}) {
  return (
    <span
      className="avatar"
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.34),
      }}
    >
      {initials}
    </span>
  );
}

export function LinkText({
  label,
  onClick,
  tone = 'accent',
}: {
  label: string;
  onClick: () => void;
  tone?: 'accent' | 'primary';
}) {
  return (
    <button
      type="button"
      className={`link-text ${tone === 'primary' ? 'link-text--primary' : ''}`.trim()}
      onClick={onClick}
    >
      <span>{label}</span>
      <Icon name="chevronRight" size={14} />
    </button>
  );
}

export function IconTile({
  icon,
  tone = 'accent',
  size = 'md',
}: {
  icon: IconName;
  tone?:
    | 'accent'
    | 'solidCyan'
    | 'danger'
    | 'solidDanger'
    | 'solidWarning'
    | 'online'
    | 'offline'
    | 'warning'
    | 'neutral';
  size?: 'md' | 'lg' | 'sm';
}) {
  const iconSize = size === 'lg' ? 32 : size === 'sm' ? 18 : 22;
  return (
    <span className={`icon-tile icon-tile--${tone} icon-tile--${size}`}>
      <Icon name={icon} size={iconSize} />
    </span>
  );
}

export function BackLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="back-link" onClick={onClick}>
      <Icon name="arrowLeft" size={16} />
      <span>{label}</span>
    </button>
  );
}

export function FilterChip({ label }: { label: string }) {
  return (
    <span className="filter-chip">
      <span>{label}</span>
      <Icon name="chevronDown" size={14} />
    </span>
  );
}

export function Pagination({
  pages,
  active,
  onChange,
}: {
  pages: number[];
  active: number;
  onChange: (page: number) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="pagination" role="navigation" aria-label={t('recordedEntries')}>
      <button
        type="button"
        className="pagination__btn"
        aria-label={t('previousPage')}
        disabled={active === 1}
        onClick={() => onChange(Math.max(1, active - 1))}
      >
        <Icon name="arrowLeft" size={14} />
      </button>
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className={`pagination__btn ${page === active ? 'pagination__btn--active' : ''}`.trim()}
          onClick={() => onChange(page)}
          aria-current={page === active ? 'page' : undefined}
        >
          {page}
        </button>
      ))}
      <button
        type="button"
        className="pagination__btn"
        aria-label="Next page"
        disabled={active === pages[pages.length - 1]}
        onClick={() => onChange(Math.min(pages[pages.length - 1], active + 1))}
      >
        <Icon name="arrowRight" size={14} />
      </button>
    </div>
  );
}

export function Card({
  title,
  subtitle,
  action,
  children,
  className = '',
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`card ${className}`.trim()}>
      {(title || action) && (
        <div className="card__head">
          <div>
            {title && <h2 className="card__title">{title}</h2>}
            {subtitle && <p className="card__subtitle">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
