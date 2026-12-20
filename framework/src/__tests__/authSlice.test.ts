import { beforeEach, describe, expect, it, vi } from "vitest";
import { authReducer, restoreState, setStatus, logout } from "../store/authSlice";

const createStorageMock = () => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string): string | null => store[key] ?? null,
    setItem: (key: string, value: string): void => {
      store[key] = value;
    },
    removeItem: (key: string): void => {
      Reflect.deleteProperty(store, key);
    },
    clear: (): void => {
      store = {};
    },
  };
};

beforeEach(() => {
  vi.stubGlobal("localStorage", createStorageMock());
});

describe("authSlice", () => {
  it("returns initial state", () => {
    const state = authReducer(undefined, { type: "unknown" });
    expect(state.status).toBe("idle");
    expect(state.isAuthenticated).toBe(false);
  });

  it("handles setStatus", () => {
    const state = authReducer(undefined, setStatus({ status: "error", message: "Ошибка" }));
    expect(state.status).toBe("error");
    expect(state.statusMessage).toBe("Ошибка");
  });

  it("handles logout", () => {
    const state = authReducer(undefined, logout());
    expect(state.isAuthenticated).toBe(false);
    expect(state.login).toBe("");
  });

  it("restores state from localStorage", () => {
    localStorage.setItem(
      "authform_auth_state",
      JSON.stringify({ login: "user@authform.dev", remember: true, savedAt: 1 }),
    );
    const state = authReducer(undefined, restoreState());
    expect(state.login).toBe("user@authform.dev");
    expect(state.remember).toBe(true);
  });
});
