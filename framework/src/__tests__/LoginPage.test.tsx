import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "../store/authSlice";
import { LoginPage } from "../pages/LoginPage";

const renderLoginPage = () => {
  const store = configureStore({ reducer: { auth: authReducer } });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    </Provider>,
  );
};

describe("LoginPage", () => {
  it("renders form fields", () => {
    renderLoginPage();
    expect(screen.getByLabelText("Email или телефон")).toBeInTheDocument();
    expect(screen.getByLabelText("Пароль")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Войти" })).toBeInTheDocument();
  });

  it("shows validation errors on empty submit", async () => {
    renderLoginPage();
    fireEvent.click(screen.getByRole("button", { name: "Войти" }));
    await waitFor(() => {
      expect(screen.getByText("Введите email или телефон")).toBeInTheDocument();
    });
    expect(screen.getByText("Введите пароль")).toBeInTheDocument();
  });

  it("toggles password visibility", () => {
    renderLoginPage();
    const password = screen.getByLabelText<HTMLInputElement>("Пароль");
    expect(password.type).toBe("password");
    fireEvent.click(screen.getByRole("button", { name: "Показать пароль" }));
    expect(password.type).toBe("text");
  });
});
