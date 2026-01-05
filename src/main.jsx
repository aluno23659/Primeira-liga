import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

// CSS do Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";

// renderiza a aplicação React dentro da div #root
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* habilita navegação por rotas */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
