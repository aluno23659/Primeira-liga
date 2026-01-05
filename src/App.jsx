// componente principal da aplicação
// aqui temos todas as importações do código.
import { Routes, Route, Link } from "react-router-dom";
// Routes contém todas as rotas da aplicação.
// Route define cada rota individualmente.
// Link é usado para navegação entre as páginas sem recarregar a página.

import ListaTimes from "./pages/ListaTimes.jsx";
// importando a página de lista de times.

import DetalheTime from "./pages/DetalheTime.jsx";
// importando a página de detalhes do time.

import BackofficeLogin from "./pages/BackofficeLogin.jsx";
// importando a página de login do backoffice.

import BackofficeTimes from "./pages/BackofficeTimes.jsx";
// importando a página de gerenciamento de times do backoffice.

// componente principal da aplicação
function App() {
  return (
    <div // container geral da aplicação
      style={{
        background: 'url("/fundo.png") center/cover fixed', // imagem de fundo: center centraliza, cover cobre toda a tela, fixed mantém fixo.
        minHeight: "100vh", // altura mínima da tela
        width: "100vw", // largura total da tela
        position: "relative", // posição relativa para os elementos filhos
        overflowY: "auto", // barra de rolagem vertical automática
      }}
    >
      {/* Overlay 1 */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100" // div cobre toda a tela
        style={{
          pointerEvents: "none", // desativa cliques neste overlay
          zIndex: 1, // ordem de empilhamento
          backgroundColor: "rgba(0,0,0,0.75)", // escurece o fundo
        }}
      />

      {/* Overlay 2 */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          pointerEvents: "none",
          zIndex: 2,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.75), rgba(0,0,0,0.6), rgba(0,0,0,0.9))", // degradê do fundo
        }}
      />

      {/* Navbar */}
      <nav
        className="navbar navbar-dark px-4" // navbar do Bootstrap
        style={{
          position: "absolute", // fixa no topo
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10, // fica acima dos outros elementos
          background: "transparent", // fundo transparente
        }}
      >
        <Link
          to="/" // link para a página inicial
          className="navbar-brand fw-bold fs-3"
          style={{ color: "#90EE90" }} // cor personalizada
        >
          PRIMEIRA LIGA
        </Link>

        {/* botão para o backoffice */}
        <Link to="/admin/login" className="btn btn-outline-light btn-sm">
          Backoffice
        </Link>
      </nav>

      {/* Conteúdo */}
      <div style={{ position: "relative", zIndex: 3, minHeight: "100vh" }}>
        <Routes>
          {/* FRONT */}
          <Route path="/" element={<ListaTimes />} />
          <Route path="/time/:xtId" element={<DetalheTime />} />

          {/* LOGIN BACKOFFICE */}
          <Route path="/admin/login" element={<BackofficeLogin />} />

          {/* PAINEL BACKOFFICE */}
          <Route path="/admin/times" element={<BackofficeTimes />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
