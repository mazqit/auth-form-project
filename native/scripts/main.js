const HARDCODED_LOGIN = "user@authform.dev";
const HARDCODED_PASSWORD = "Password123";
const STORAGE_KEY = "authform_auth_state";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{10,18}$/;

const form = document.getElementById("login-form");
const loginInput = document.getElementById("login");
const passwordInput = document.getElementById("password");
const rememberCheckbox = document.getElementById("remember");
const submitBtn = document.getElementById("submit-btn");
const togglePasswordBtn = document.getElementById("toggle-password");
const loginError = document.getElementById("login-error");
const passwordError = document.getElementById("password-error");
const formStatus = document.getElementById("form-status");
const snowContainer = document.getElementById("snow");
const confettiContainer = document.getElementById("confetti");

const setError = (input, errorEl, message) => {
  input.setAttribute("aria-invalid", "true");
  errorEl.textContent = message;
  input.classList.add("shake");
  window.setTimeout(() => input.classList.remove("shake"), 400);
};

const clearError = (input, errorEl) => {
  input.removeAttribute("aria-invalid");
  errorEl.textContent = "";
};

const validateLogin = (value) => {
  const trimmed = value.trim();
  if (!trimmed) return "Введите email или телефон";
  if (EMAIL_RE.test(trimmed) || PHONE_RE.test(trimmed)) return "";
  return "Некорректный email или телефон";
};

const validatePassword = (value) => {
  if (!value) return "Введите пароль";
  if (value.length < 8) return "Пароль должен быть не короче 8 символов";
  return "";
};

const validateField = (input, errorEl, validator) => {
  const message = validator(input.value);
  if (message) {
    setError(input, errorEl, message);
    return false;
  }
  clearError(input, errorEl);
  return true;
};

const saveState = (login, remember) => {
  try {
    if (!remember) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ login, remember, savedAt: Date.now() })
    );
  } catch (error) {
    console.warn("Не удалось сохранить состояние", error);
  }
};

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed.login !== "string") return null;
    return parsed;
  } catch (error) {
    console.warn("Не удалось прочитать состояние", error);
    return null;
  }
};

const restoreState = () => {
  const state = loadState();
  if (!state) return;
  loginInput.value = state.login;
  rememberCheckbox.checked = Boolean(state.remember);
  if (state.remember) {
    formStatus.textContent = `С возвращением, ${state.login}`;
    formStatus.dataset.state = "success";
  }
};

const showStatus = (message, state = "") => {
  formStatus.textContent = message;
  if (state) {
    formStatus.dataset.state = state;
  } else {
    delete formStatus.dataset.state;
  }
};

const setLoading = (isLoading) => {
  submitBtn.disabled = isLoading;
  submitBtn.classList.toggle("btn--loading", isLoading);
};

const handleSubmit = (event) => {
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
    const login = loginInput.value.trim();
    const password = passwordInput.value;

    if (login === HARDCODED_LOGIN && password === HARDCODED_PASSWORD) {
      saveState(login, rememberCheckbox.checked);
      showStatus("Успешный вход. Добро пожаловать!", "success");
      launchConfetti();
    } else {
      showStatus("Неверный логин или пароль", "error");
      passwordInput.classList.add("shake");
      window.setTimeout(() => passwordInput.classList.remove("shake"), 400);
    }

    setLoading(false);
  }, 700);
};

const handleTogglePassword = () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePasswordBtn.textContent = isHidden ? "Скрыть" : "Показать";
  togglePasswordBtn.setAttribute("aria-pressed", String(isHidden));
  togglePasswordBtn.setAttribute(
    "aria-label",
    isHidden ? "Скрыть пароль" : "Показать пароль"
  );
};

const handleLoginInput = () => {
  if (loginInput.getAttribute("aria-invalid") === "true") {
    validateField(loginInput, loginError, validateLogin);
  }
};

const handlePasswordInput = () => {
  if (passwordInput.getAttribute("aria-invalid") === "true") {
    validateField(passwordInput, passwordError, validatePassword);
  }
};

const createSnow = () => {
  const fragment = document.createDocumentFragment();
  const count = 40;
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snow__flake";
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.animationDuration = `${6 + Math.random() * 8}s`;
    flake.style.animationDelay = `${Math.random() * 6}s`;
    flake.style.opacity = String(0.3 + Math.random() * 0.6);
    flake.style.transform = `scale(${0.5 + Math.random()})`;
    fragment.appendChild(flake);
  }
  snowContainer.appendChild(fragment);
};

const launchConfetti = () => {
  const fragment = document.createDocumentFragment();
  const colors = ["#c162f3", "#a94be0", "#4cd97b", "#ffd166", "#ff6b81"];
  for (let i = 0; i < 60; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti__piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${2 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    fragment.appendChild(piece);
  }
  confettiContainer.appendChild(fragment);
  window.setTimeout(() => {
    confettiContainer.innerHTML = "";
  }, 5000);
};

const KONAMI = [
  "ArrowUp", "ArrowUp",
  "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight",
  "ArrowLeft", "ArrowRight",
  "b", "a",
];

let konamiIndex = 0;

const handleKeyDown = (event) => {
  const expected = KONAMI[konamiIndex];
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