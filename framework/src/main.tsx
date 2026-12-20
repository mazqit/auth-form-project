import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { store } from "./store";
import { restoreState } from "./store/authSlice";
import "./styles/reset.css";
import "./styles/main.css";

const container = document.getElementById("root");
if (!container) {
  throw new Error("Root element not found");
}

store.dispatch(restoreState());

createRoot(container).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
