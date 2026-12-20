import { useState, type SubmitEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Checkbox } from "../components/Checkbox";
import { Confetti } from "../components/Confetti";
import { SocialButtons } from "../components/SocialButtons";
import { TextField } from "../components/TextField";
import { useKonami } from "../hooks/useKonami";
import { loginThunk } from "../store/authSlice";
import type { AppDispatch, RootState } from "../store";
import { validateLogin, validatePassword } from "../validation";

export const LoginPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { status, statusMessage, login: authLogin } = useSelector((state: RootState) => state.auth);

  const [login, setLogin] = useState(authLogin);
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [konamiActivated, setKonamiActivated] = useState(false);

  const isSubmitting = status === "loading";

  const handleKonami = () => {
    setKonamiActivated(true);
    setConfettiTrigger((value) => value + 1);
    window.setTimeout(() => {
      setKonamiActivated(false);
    }, 5000);
  };

  useKonami(handleKonami);

  const submitLogin = () =>
    dispatch(loginThunk({ credentials: { login, password }, remember }))
      .unwrap()
      .then((result) => {
        if (result.ok) {
          setConfettiTrigger((value) => value + 1);
        }
      });

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextLoginError = validateLogin(login);
    const nextPasswordError = validatePassword(password);
    setLoginError(nextLoginError);
    setPasswordError(nextPasswordError);
    if (nextLoginError || nextPasswordError) return;

    void submitLogin().catch((error: unknown) => {
      console.error("Ошибка входа", error);
    });
  };

  const statusText = konamiActivated ? "Пасхалка" : statusMessage;
  const statusState = konamiActivated
    ? "success"
    : status === "success"
      ? "success"
      : status === "error"
        ? "error"
        : undefined;

  return (
    <section className="auth" aria-labelledby="auth-title">
      <h1 className="auth__title" id="auth-title">
        С возвращением
      </h1>
      <p className="auth__subtitle">Войдите, чтобы продолжить</p>

      <SocialButtons />

      <div className="auth__divider" role="separator" aria-label="или">
        <span>или</span>
      </div>

      <form className="auth__form" id="login-form" onSubmit={handleSubmit}>
        <TextField
          id="login"
          label="Email или телефон"
          type="text"
          value={login}
          placeholder="you@example.com"
          autoComplete="username"
          inputMode="email"
          error={loginError}
          onChange={(value) => {
            setLogin(value);
            if (loginError) setLoginError(validateLogin(value));
          }}
        />
        <TextField
          id="password"
          label="Пароль"
          type={showPassword ? "text" : "password"}
          value={password}
          placeholder="Минимум 8 символов"
          autoComplete="current-password"
          error={passwordError}
          showPasswordToggle
          isPasswordVisible={showPassword}
          onChange={(value) => {
            setPassword(value);
            if (passwordError) setPasswordError(validatePassword(value));
          }}
          onTogglePassword={() => {
            setShowPassword((value) => !value);
          }}
        />

        <div className="auth__row">
          <Link className="link" to="/forgot">
            Забыли пароль?
          </Link>
          <Checkbox
            id="remember"
            label="Запомнить меня"
            checked={remember}
            onChange={setRemember}
          />
        </div>

        <Button type="submit" variant="primary" isLoading={isSubmitting}>
          Войти
        </Button>

        <p
          className="auth__status"
          id="form-status"
          role="status"
          aria-live="polite"
          data-state={statusState}
        >
          {statusText}
        </p>
      </form>

      <p className="auth__footer">
        Нет аккаунта?{" "}
        <Link className="link" to="/register">
          Создать
        </Link>
      </p>

      <Confetti trigger={confettiTrigger} />
    </section>
  );
};
