import { Link } from "react-router-dom";

export const RegisterPage = () => (
  <section className="auth" aria-labelledby="register-title">
    <h1 className="auth__title" id="register-title">
      Регистрация
    </h1>
    <p className="auth__subtitle">Пока это только заглушка - форма в разработке</p>
    <p className="auth__footer">
      Уже есть аккаунт?{" "}
      <Link className="link" to="/">
        Войти
      </Link>
    </p>
  </section>
);
