export type Validator = (value: string) => string;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{10,18}$/;

export const validateLogin: Validator = (value) => {
  const trimmed = value.trim();
  if (!trimmed) return "Введите email или телефон";
  if (EMAIL_RE.test(trimmed) || PHONE_RE.test(trimmed)) return "";
  return "Некорректный email или телефон";
};

export const validatePassword: Validator = (value) => {
  if (!value) return "Введите пароль";
  if (value.length < 8) return "Пароль должен быть не короче 8 символов";
  return "";
};
