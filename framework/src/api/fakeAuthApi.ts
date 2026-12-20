export interface Credentials {
  login: string;
  password: string;
}

const HARDCODED_LOGIN = "user@authform.dev";
const HARDCODED_PASSWORD = "Password123";

const DELAY_MS = 700;

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });

export const loginRequest = async (credentials: Credentials): Promise<{ ok: boolean }> => {
  await delay(DELAY_MS);
  const ok =
    credentials.login.trim() === HARDCODED_LOGIN && credentials.password === HARDCODED_PASSWORD;
  return { ok };
};
