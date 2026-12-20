import { Link } from "react-router-dom";

export const Header = () => (
  <header className="page__header">
    <Link className="logo" to="/" aria-label="AuthForm - на главную">
      <span className="logo__mark" aria-hidden="true">
        AF
      </span>
      <span className="logo__text">AuthForm</span>
    </Link>
    <nav className="page__nav" aria-label="Основная навигация">
      <Link className="nav-link" to="/">
        Вход
      </Link>
      <Link className="nav-link" to="/register">
        Регистрация
      </Link>
      <Link className="nav-link" to="/forgot">
        Забыли пароль?
      </Link>
    </nav>
  </header>
);
