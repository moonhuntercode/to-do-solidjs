// src/index.jsx
/* @refresh reload */
import { render } from "solid-js/web";
import { ErrorBoundary } from "solid-js";
import App from "./App.jsx";
import "./globals.css";

const root = document.getElementById("root");

if (import.meta.env.DEV && !(root instanceof HTMLElement)) {
  throw new Error(
    "Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute is misspelled?"
  );
}

render(
  () => (
    // ✅ ENVOLVEMOS la app con ErrorBoundary para una gestión de errores global.
    // Cualquier error de renderizado en `App` será capturado aquí.
    <ErrorBoundary
      fallback={(error, reset) => (
        <div id="error-fallback">
          <h2>❌ Algo salió mal...</h2>
          <p>
            Ocurrió un error en la aplicación. Puede deberse a datos corruptos del
            navegador.
          </p>
          <code id="error-message">{error.message}</code>
          <button onClick={reset}>Intentar de nuevo</button>
        </div>
      )}
    >
      <App />
    </ErrorBoundary>
  ),
  root
);
