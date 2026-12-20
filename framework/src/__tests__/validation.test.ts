import { describe, expect, it } from "vitest";
import { validateLogin, validatePassword } from "../validation";

describe("validateLogin", () => {
  it("returns error for empty string", () => {
    expect(validateLogin("")).toBe("Введите email или телефон");
  });

  it("accepts valid email", () => {
    expect(validateLogin("user@authform.dev")).toBe("");
  });

  it("rejects invalid login", () => {
    expect(validateLogin("abc")).toBe("Некорректный email или телефон");
  });
});

describe("validatePassword", () => {
  it("returns error for empty string", () => {
    expect(validatePassword("")).toBe("Введите пароль");
  });

  it("returns error for short password", () => {
    expect(validatePassword("1234567")).toBe("Пароль должен быть не короче 8 символов");
  });

  it("accepts password of exactly 8 characters", () => {
    expect(validatePassword("12345678")).toBe("");
  });
});
