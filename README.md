# AuthForm
# Мазеин Андрей РИС 25-3

Учебный проект по курсу "Разработка на JS (2026)". Форма авторизации сделана три раза: на чистом HTML/CSS/JS, потом с инфраструктурой (TypeScript, Vite, ESLint, Prettier, Vitest), потом на React.

## Структура

- `native/` - этап 1, чистые HTML/CSS/JS без сборки
- `with-infrastructure/` - этап 2, тот же проект с TypeScript, Vite, ESLint, Prettier и Vitest
- `framework/` - этап 3, React + Redux Toolkit + React Router

## Про терминал

Все команды в README даны для unix-терминала: git bash / MINGW64, Linux, macOS. На Windows удобно использовать **git bash** - правый клик внутри папки проекта -> "Open Git Bash here". Все этапы запускал через Git Bash.

## Запуск

### native

Проще всего открыть `native/index.html` в браузере. Или поднять локальный сервер:

    cd native
    npx serve .

### with-infrastructure

    cd with-infrastructure
    npm install
    npm run serve

### framework

    cd framework
    npm install
    npm run serve

## Данные для входа

- Логин: `user@authform.dev`
- Пароль: `Password123`

## Этап 1. Нативные технологии

### Что есть

- Шапка, подвал, семантика: `header`, `main`, `section`, `nav`, `form`, `label`, `footer`.
- Форма: кнопки Google и Яндекс, разделитель "или", поля email/телефон и пароль, кнопка "Показать", чекбокс "Запомнить меня", кнопка "Войти".
- Стили: светлая тема, сброс нативных стилей в `reset.css`, `transition` на инпуты/кнопки/чекбокс, `@keyframes` (`shake`, `spin`, `snow-fall`), медиа-запросы на 768px и 480px.
- JS: валидация email/телефона и пароля, сообщения об ошибках, проверка пары `user@authform.dev` / `Password123`, сохранение логина и флага "Запомнить меня" в `localStorage`, обработчики `submit`, `click`, `input`, `keydown`.
- Бонусы: снежинки на фоне, конфетти при успешном входе, пасхалка на Konami-код.

### ? Как сделана доступность

Постарался, чтобы формой можно было пользоваться с клавиатуры и скринридером:

- Семантические теги вместо `div` - `header`, `main`, `section`, `nav`, `form`, `footer`.
- Все `<label>` привязаны к полям через `for` и `id`.
- При ошибке на инпут вешается `aria-invalid="true"`, а текст ошибки выводится в блок под полем с `role="alert"` и `aria-live="polite"`.
- У кнопки "Показать" меняется `aria-pressed` и `aria-label` - понятно, скрыт пароль или открыт.
- Декоративные иконки помечены `aria-hidden="true"`, у кнопок соцсетей есть `aria-label`.
- Фокус виден через `:focus-visible` - только при навигации с клавиатуры, не при клике мышкой.
- Учтён `prefers-reduced-motion`: анимации отключаются, если система просит.
- У полей есть `autocomplete="username"` и `autocomplete="current-password"` для менеджеров паролей.

### ? Обоснование подхода к вёрстке

Использовал все три подхода, каждый под свою задачу:

- **Grid** - для `.page__main`. `display: grid; place-items: center;` центрирует карточку по вертикали и горизонтали без дополнительных контейнеров.
- **Flex** - для шапки и подвала, чтобы разнести логотип и ссылки по краям через `justify-content: space-between`. А также внутри формы, соцкнопок и полей - там элементы идут друг за другом с одинаковыми отступами через `gap`.
- **Блочная модель** - для базовой структуры страницы и ограничения ширины карточки.

### ? Выбор брейкпоинтов

Две точки перехода - `768px` и `480px`:

- **768px** - планшеты и узкие окна. Скрываю навигацию в шапке, иначе она налезает на логотип. Уменьшаю паддинги карточки. Подвал перестраиваю в колонку.
- **480px** - смартфоны. Уменьшаю заголовок и переношу ссылку "Забыли пароль?" под чекбокс "Запомнить меня": в одну строку на узком экране им тесно.

### ? Почему localStorage для сохранения данных

Для логина и флага "Запомнить меня" выбрал `localStorage`. Данные не пропадают после закрытия вкладки или перезагрузки, в отличие от `sessionStorage`. А работать с ним проще, чем с `document.cookie`.

При этом **пароль в `localStorage` не сохраняется** - только логин и состояние чекбокса. Если "Запомнить меня" выключено, ключ из `localStorage` удаляется и логин не подставляется при следующем открытии. Хранить пароль в открытом виде в браузере небезопасно: любой JS на странице его прочитает. В реальном проекте вместо этого с бэкенда приходил бы токен авторизации, обычно в `httpOnly` cookie.

### ? Стрелочные или именованные функции

Использую оба варианта. Стрелочные (`const validateLogin = ...`) удобны для коротких валидаторов и хелперов - компактнее записываются. Именованные (`handleSubmit`, `createSnow`, `launchConfetti`) лучше для обработчиков и функций с побочными эффектами: их проще искать в коде и читать в стектрейсе при отладке.

### ? Бонусы

- Снежинки на фоне - генерируются в JS, анимация на CSS.
- Конфетти при успешном входе.
- Пасхалка: Konami-код (`↑ ↑ ↓ ↓ ← → ← → B A`) выводит сообщение "Пасхалка" и запускает конфетти.

## Этап 2. Инфраструктура

### Что добавлено

- `package.json` с `engines` (node >= 26, npm >= 12) и командами `serve`, `build`, `typecheck`, `lint`, `lint:fix`, `format`, `format:check`, `test`.
- `.nvmrc` с версией Node 26.
- TypeScript в строгом режиме (`strict`, `noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitReturns`).
- Vite как сборщик и дев-сервер.
- ESLint (flat config, `strictTypeChecked` + `stylisticTypeChecked`) + Prettier.
- Vitest для юнит-тестов.

### ? Почему npm

Использую npm: он идёт вместе с Node.js, не требует отдельной установки. Для проекта с одной формой и тестами его хватает. Версия зафиксирована в `engines` в `package.json`.

### ? Почему nvm

`.nvmrc` с `26` фиксирует мажорную версию Node. Это удобно, если на машине несколько проектов с разными версиями: `nvm use` подхватит нужную. Версия также продублирована в `engines` в `package.json`.

### ? Почему такие настройки TypeScript

- `strict: true` - включает все строгие проверки: `noImplicitAny`, `strictNullChecks` и т.д.
- `noUnusedLocals` и `noUnusedParameters` - не дают оставлять мёртвый код.
- `noUncheckedIndexedAccess` - заставляет проверять результат обращения по индексу. Например, `colors[i]` может быть `undefined`.
- `exactOptionalPropertyTypes` - не даёт присвоить `undefined` в опциональное поле, если оно не разрешено явно.
- `noImplicitReturns` - все ветки функции должны возвращать значение.
- `noEmit: true` - типы проверяются, но файлы не генерируются. Сборкой занимается Vite.
- `types: ["vitest/globals", "node"]` - `vitest/globals` добавляет `describe`/`it`/`expect` без импорта, `node` даёт типы для `vite.config.ts`, например `process`.

### ? Почему Vite

Vite даёт быстрый dev-сервер с HMR, из коробки поддерживает TypeScript и ES-модули, минифицирует сборку. Конфиг минимальный: `vite.config.ts` с портом и `outDir`. Команды: `npm run serve` - дев-сервер, `npm run build` - сборка. Сначала `tsc --noEmit`, потом `vite build`. Проверял в Git Bash (MINGW64). В конфигах нет путей с обратными слэшами, так что на Linux/macOS тоже запустится.

### ? Почему ESLint + Prettier

ESLint (flat config, `@eslint/js` + `typescript-eslint` со `strictTypeChecked` и `stylisticTypeChecked`) ловит ошибки типов и стиля. Prettier отвечает за форматирование. `eslint-config-prettier` в конце отключает конфликтующие правила.

Конфиг Prettier минимальный: `semi: true` (точка с запятой), `singleQuote: false` (двойные кавычки), `printWidth: 100`, `trailingComma: "all"`. Это стандарт для TS/React-проектов - избавляет от споров о стиле и автоматически приводит код к единому виду. `npm run format` перезаписывает файлы (`prettier --write`), `npm run format:check` только проверяет (`prettier --check`). Команды ESLint: `npm run lint`, `npm run lint:fix`.

### ? Почему Vitest

Vitest нативно дружит с Vite: общий конфиг, тот же резолвер. Быстро запускается и не требует отдельной настройки. Конфигурация - в `vite.config.ts`: `test: { globals: true, environment: "node" }`. Тесты - в `src/__tests__/validation.test.ts`, проверяют `validateLogin` и `validatePassword`.

### ? Типы данных приложения

- `AuthState` - то, что сохраняется в `localStorage`: `{ login: string; remember: boolean; savedAt: number }`.
- `Credentials` - пара логин/пароль при сабмите: `{ login: string; password: string }`.
- `Validator` - функция валидации: `(value: string) => string`. Пустая строка - ошибки нет.

## Этап 3. Фреймворк

### Что добавлено

- React 19 + TypeScript, Vite, ESLint, Prettier, Vitest - инфраструктура скопирована с этапа 2.
- Redux Toolkit для стейта авторизации (`authSlice`).
- React Router для страниц `/`, `/register`, `/forgot`.
- Фейковый API `loginRequest` в `src/api/fakeAuthApi.ts` с задержкой 700 мс.
- Компоненты: `Header`, `Footer`, `SocialButtons`, `TextField`, `Checkbox`, `Button`, `Snow`, `Confetti`.
- Тесты: `validation.test.ts`, `authSlice.test.ts`, `LoginPage.test.tsx` (Vitest + React Testing Library).

### ? Почему React

React 19 - актуальная версия. Функциональные компоненты и хуки, JSX + TypeScript для типизации пропсов и автодополнения.

### ? Почему Redux Toolkit

Redux Toolkit - стандартный способ работы с Redux без лишнего шаблонного кода. Слайс `authSlice` хранит логин, флаг "Запомнить меня", статус (`idle`/`loading`/`success`/`error`), сообщение и `isAuthenticated`. Асинхронный `loginThunk` вызывает `loginRequest` из `src/api/fakeAuthApi.ts`. `restoreState` читает `localStorage` при монтировании `App` в `useEffect`. `configureStore` собирает стор с одним редьюсером `auth`.

### ? Почему React Router

React Router даёт роутинг без перезагрузки. Три страницы: вход (`/`), регистрация (`/register`), восстановление пароля (`/forgot`). Навигация в шапке и в карточке. `BrowserRouter` подключается в `main.tsx` и оборачивает `<App />`.

### ? Почему фейковый API

`src/api/fakeAuthApi.ts` - функция `loginRequest`. Она ждёт 700 мс и сравнивает логин и пароль с заранее заданными `user@authform.dev` / `Password123`. Это имитирует реальный запрос и позволяет показать состояние загрузки (`loading`) в кнопке. Никаких сетевых запросов нет - всё локально.

### ? Почему Vitest + React Testing Library

Vitest уже настроен на этапе 2 и дружит с Vite. React Testing Library - стандарт для тестирования компонентов: рендерит компонент, даёт доступ по ролям и тексту, не привязывается к деталям реализации. `@testing-library/jest-dom` добавляет матчеры вроде `toBeInTheDocument`. `jsdom` - окружение для DOM в тестах.

### ? Бонусы

- Роутинг: три страницы (`/`, `/register`, `/forgot`).
- Фейковый API с задержкой.
- Анимации: снежинки, конфетти, дрожание инпутов при ошибке.
- Компонентный подход: `TextField`, `Checkbox`, `Button`, `SocialButtons`, `Header`, `Footer`, `Snow`, `Confetti`.