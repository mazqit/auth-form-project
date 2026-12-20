import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  type?: "button" | "submit";
  variant?: "primary" | "social";
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export const Button = ({
  children,
  type = "button",
  variant = "primary",
  isLoading = false,
  disabled = false,
  onClick,
}: ButtonProps) => (
  <button
    type={type}
    className={`btn btn--${variant}${isLoading ? " btn--loading" : ""}`}
    disabled={disabled || isLoading}
    onClick={onClick}
  >
    <span className="btn__label">{children}</span>
    <span className="btn__spinner" aria-hidden="true" />
  </button>
);
