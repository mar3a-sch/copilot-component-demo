import "./Button.css";

export interface ButtonProps {
  /** Beschriftung des Buttons */
  label: string;
  /** Optische Variante */
  variant?: "primary" | "secondary";
  /** Klick-Handler */
  onClick?: () => void;
  disabled?: boolean;
}

/**
 * Wiederverwendbarer Button – dient als Referenz für unsere Komponenten-Konventionen.
 */
export function Button({ label, variant = "primary", onClick, disabled = false }: ButtonProps) {
  return (
    <button
      type="button"
      className={`btn btn--${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}
