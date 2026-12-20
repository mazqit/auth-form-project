import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { loginRequest, type Credentials } from "../api/fakeAuthApi";

interface AuthState {
  login: string;
  remember: boolean;
  status: "idle" | "loading" | "success" | "error";
  statusMessage: string;
  isAuthenticated: boolean;
}

const STORAGE_KEY = "authform_auth_state";

const initialState: AuthState = {
  login: "",
  remember: false,
  status: "idle",
  statusMessage: "",
  isAuthenticated: false,
};

export const loginThunk = createAsyncThunk<
  { ok: boolean; login: string; remember: boolean },
  { credentials: Credentials; remember: boolean }
>("auth/login", async ({ credentials, remember }) => {
  const response = await loginRequest(credentials);
  return { ok: response.ok, login: credentials.login.trim(), remember };
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    restoreState: (state) => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed: unknown = JSON.parse(raw);
        if (
          typeof parsed === "object" &&
          parsed !== null &&
          "login" in parsed &&
          typeof parsed.login === "string"
        ) {
          state.login = parsed.login;
          state.remember = "remember" in parsed ? Boolean(parsed.remember) : false;
          if (state.remember) {
            state.statusMessage = `С возвращением, ${state.login}`;
            state.status = "success";
          }
        }
      } catch (error) {
        console.warn("Не удалось прочитать состояние", error);
      }
    },
    setStatus: (state, action: PayloadAction<{ status: AuthState["status"]; message: string }>) => {
      state.status = action.payload.status;
      state.statusMessage = action.payload.message;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.login = "";
      state.status = "idle";
      state.statusMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = "loading";
        state.statusMessage = "Проверяем данные…";
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        if (action.payload.ok) {
          state.status = "success";
          state.statusMessage = "Успешный вход. Добро пожаловать!";
          state.login = action.payload.login;
          state.remember = action.payload.remember;
          state.isAuthenticated = true;
          try {
            if (action.payload.remember) {
              localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                  login: action.payload.login,
                  remember: action.payload.remember,
                  savedAt: Date.now(),
                }),
              );
            } else {
              localStorage.removeItem(STORAGE_KEY);
            }
          } catch (error) {
            console.warn("Не удалось сохранить состояние", error);
          }
        } else {
          state.status = "error";
          state.statusMessage = "Неверный логин или пароль";
          state.isAuthenticated = false;
        }
      })
      .addCase(loginThunk.rejected, (state) => {
        state.status = "error";
        state.statusMessage = "Что-то пошло не так. Попробуйте ещё раз.";
      });
  },
});

export const { restoreState, setStatus, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;
