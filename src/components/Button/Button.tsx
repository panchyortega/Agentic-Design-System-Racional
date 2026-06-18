import type { ButtonProps } from './Button.types';
import './Button.css';

export function Button({
  label,
  variant = 'primary',
  size = 'medium',
  loading = false,
  leadingIcon,
  trailingIcon,
  disabled,
  className,
  ...props
}: ButtonProps) {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    loading && 'btn--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <div className="btn__content">
          <span className="btn__spinner" aria-hidden="true" />
        </div>
      ) : (
        <div className="btn__content">
          {leadingIcon && <span className="btn__icon">{leadingIcon}</span>}
          <span className="btn__label">{label}</span>
          {trailingIcon && <span className="btn__icon">{trailingIcon}</span>}
        </div>
      )}
    </button>
  );
}
