interface TextFieldProps {
  id: string;
  label: string;
  type: "text" | "password";
  value: string;
  placeholder: string;
  autoComplete: string;
  error: string;
  inputMode?: "email" | "text";
  onChange: (value: string) => void;
  onTogglePassword?: () => void;
  showPasswordToggle?: boolean;
  isPasswordVisible?: boolean;
}

export const TextField = ({
  id,
  label,
  type,
  value,
  placeholder,
  autoComplete,
  error,
  inputMode,
  onChange,
  onTogglePassword,
  showPasswordToggle,
  isPasswordVisible,
}: TextFieldProps) => (
  <div className="field">
    <label className="field__label" htmlFor={id}>
      {label}
    </label>
    <div className="field__control">
      <input
        className={`field__input${error ? " shake" : ""}`}
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-describedby={`${id}-error`}
        aria-invalid={error ? "true" : undefined}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
      {showPasswordToggle && onTogglePassword && (
        <button
          type="button"
          className="field__toggle"
          aria-label={isPasswordVisible ? "Скрыть пароль" : "Показать пароль"}
          aria-pressed={Boolean(isPasswordVisible)}
          onClick={onTogglePassword}
        >
          {isPasswordVisible ? "Скрыть" : "Показать"}
        </button>
      )}
    </div>
    <p className="field__error" id={`${id}-error`} role="alert" aria-live="polite">
      {error}
    </p>
  </div>
);
