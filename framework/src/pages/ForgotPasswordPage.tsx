import { Link } from "react-router-dom";

export const ForgotPasswordPage = () => (
  <section className="auth" aria-labelledby="forgot-title">
    <h1 className="auth__title" id="forgot-title">
      Восстановление пароля
    </h1>
    <p className="auth__subtitle">Ссылка для сброса пока не отправляется - это заглушка</p>
    <p className="auth__footer">
      <Link className="link" to="/">
        Назад ко входу
      </Link>
    </p>
  </section>
);
