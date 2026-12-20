import googleIcon from "../assets/google.svg";
import yandexIcon from "../assets/yandex.svg";

export const SocialButtons = () => (
  <div className="auth__socials">
    <button type="button" className="btn btn--social" aria-label="Войти через Google">
      <img className="btn__icon" src={googleIcon} alt="" aria-hidden="true" />
      <span>Продолжить с Google</span>
    </button>
    <button type="button" className="btn btn--social" aria-label="Войти через Яндекс">
      <img className="btn__icon" src={yandexIcon} alt="" aria-hidden="true" />
      <span>Продолжить с Яндекс</span>
    </button>
  </div>
);
