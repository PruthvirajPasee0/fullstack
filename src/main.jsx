import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Disable Vite error overlay in development
if (import.meta.env.DEV) {
  const style = document.createElement('style');
  style.textContent = `
    body > iframe {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <App />
);
