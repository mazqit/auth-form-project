import "./styles/reset.css";
import "./styles/main.css";
import { validateLogin, validatePassword, type Validator } from "./validation";

interface AuthState {
  login: string;
  remember: boolean;
  savedAt: number;
}

interface Credentials {
  login: string;
  password: string;
}

const HARDCODED_LOGIN = "user@authform.dev";
const HARDCODED_PASSWORD = "Password123";
const STORAGE_KEY = "authform_auth_state";

const getElement = (id: string): HTMLElement => {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Element with id "${id}" not found`);
  }
  return element;
};

const form = getElement("login-form") as HTMLFormElement;
const loginInput = getElement("login") as HTMLInputElement;
const passwordInput = getElement("password") as HTMLInputElement;
const rememberCheckbox = getElement("remember") as HTMLInputElement;
const submitBtn = getElement("submit-btn") as HTMLButtonElement;
const togglePasswordBtn = getElement("toggle-password") as HTMLButtonElement;
const loginError = getElement("login-error") as HTMLParagraphElement;
const passwordError = getElement("password-error") as HTMLParagraphElement;
const formStatus = getElement("form-status") as HTMLParagraphElement;
const snowContainer = getElement("snow") as HTMLDivElement;
const confettiContainer = getElement("confetti") as HTMLDivElement;

const setError = (input: HTMLInputElement, errorEl: HTMLElement, message: string): void => {
  input.setAttribute("aria-invalid", "true");
  errorEl.textContent = message;
  input.classList.add("shake");
  window.setTimeout(() => {
    input.classList.remove("shake");
  }, 400);
};

const clearError = (input: HTMLInputElement, errorEl: HTMLElement): void => {
  input.removeAttribute("aria-invalid");
  errorEl.textContent = "";
};

const validateField = (
  input: HTMLInputElement,
  errorEl: HTMLElement,
  validator: Validator,
): boolean => {
  const message = validator(input.value);
  if (message) {
    setError(input, errorEl, message);
    return false;
  }
  clearError(input, errorEl);
  return true;
};

const saveState = (login: string, remember: boolean): void => {
  try {
    if (!remember) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    const state: AuthState = { login, remember, savedAt: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Не удалось сохранить состояние", error);
  }
};

const loadState = (): AuthState | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "login" in parsed &&
      typeof parsed.login === "string"
    ) {
      return parsed as AuthState;
    }
    return null;
  } catch (error) {
    console.warn("Не удалось прочитать состояние", error);
    return null;
  }
};

const restoreState = (): void => {
  const state = loadState();
  if (!state) return;
  rememberCheckbox.checked = state.remember;
  if (state.remember) {
    loginInput.value = state.login;
    formStatus.textContent = `С возвращением, ${state.login}`;
    formStatus.dataset.state = "success";
  }
};

const showStatus = (message: string, state = ""): void => {
  formStatus.textContent = message;
  if (state) {
    formStatus.dataset.state = state;
  } else {
    delete formStatus.dataset.state;
  }
};

const setLoading = (isLoading: boolean): void => {
  submitBtn.disabled = isLoading;
  submitBtn.classList.toggle("btn--loading", isLoading);
};

const handleSubmit = (event: SubmitEvent): void => {
  event.preventDefault();

  const isLoginValid = validateField(loginInput, loginError, validateLogin);
  const isPasswordValid = validateField(passwordInput, passwordError, validatePassword);

  if (!isLoginValid || !isPasswordValid) {
    showStatus("Проверьте поля формы", "error");
    return;
  }

  setLoading(true);
  showStatus("Проверяем данные…");

  window.setTimeout(() => {
    const credentials: Credentials = {
      login: loginInput.value.trim(),
      password: passwordInput.value,
    };

    if (credentials.login === HARDCODED_LOGIN && credentials.password === HARDCODED_PASSWORD) {
      saveState(credentials.login, rememberCheckbox.checked);
      showStatus("Успешный вход. Добро пожаловать!", "success");
      launchConfetti();
    } else {
      showStatus("Неверный логин или пароль", "error");
      passwordInput.classList.add("shake");
      window.setTimeout(() => {
        passwordInput.classList.remove("shake");
      }, 400);
    }

    setLoading(false);
  }, 700);
};

const handleTogglePassword = (): void => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePasswordBtn.textContent = isHidden ? "Скрыть" : "Показать";
  togglePasswordBtn.setAttribute("aria-pressed", String(isHidden));
  togglePasswordBtn.setAttribute("aria-label", isHidden ? "Скрыть пароль" : "Показать пароль");
};

const handleLoginInput = (): void => {
  if (loginInput.getAttribute("aria-invalid") === "true") {
    validateField(loginInput, loginError, validateLogin);
  }
};

const handlePasswordInput = (): void => {
  if (passwordInput.getAttribute("aria-invalid") === "true") {
    validateField(passwordInput, passwordError, validatePassword);
  }
};

const createSnow = (): void => {
  const fragment = document.createDocumentFragment();
  const count = 40;
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snow__flake";
    flake.style.left = `${String(Math.random() * 100)}vw`;
    flake.style.animationDuration = `${String(6 + Math.random() * 8)}s`;
    flake.style.animationDelay = `${String(Math.random() * 6)}s`;
    flake.style.opacity = String(0.3 + Math.random() * 0.6);
    flake.style.transform = `scale(${String(0.5 + Math.random())})`;
    fragment.appendChild(flake);
  }
  snowContainer.appendChild(fragment);
};

const launchConfetti = (): void => {
  const fragment = document.createDocumentFragment();
  const colors = ["#c162f3", "#a94be0", "#4cd97b", "#ffd166", "#ff6b81"];
  for (let i = 0; i < 60; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti__piece";
    piece.style.left = `${String(Math.random() * 100)}vw`;
    const color = colors[i % colors.length];
    if (color) {
      piece.style.background = color;
    }
    piece.style.animationDuration = `${String(2 + Math.random() * 2)}s`;
    piece.style.animationDelay = `${String(Math.random() * 0.6)}s`;
    fragment.appendChild(piece);
  }
  confettiContainer.appendChild(fragment);
  window.setTimeout(() => {
    confettiContainer.innerHTML = "";
  }, 5000);
};

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
] as const;

let konamiIndex = 0;

const handleKeyDown = (event: KeyboardEvent): void => {
  const expected: string | undefined = KONAMI[konamiIndex];
  const pressed = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (pressed === expected) {
    konamiIndex += 1;
    if (konamiIndex === KONAMI.length) {
      konamiIndex = 0;
      showStatus("Пасхалка", "success");
      launchConfetti();
      window.setTimeout(() => {
        showStatus("");
      }, 5000);
    }
    return;
  }
  konamiIndex = pressed === KONAMI[0] ? 1 : 0;
};

form.addEventListener("submit", handleSubmit);
togglePasswordBtn.addEventListener("click", handleTogglePassword);
loginInput.addEventListener("input", handleLoginInput);
passwordInput.addEventListener("input", handlePasswordInput);
document.addEventListener("keydown", handleKeyDown);

createSnow();
restoreState();
