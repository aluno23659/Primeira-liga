//compenente principal da aplicação
//aqui temos todas a importação do codigo.
import { Routes, Route, Link } from "react-router-dom";
//routes contem todas as rotas da aplicaçáo.
// route define cada rota individualmente.
// link é usado para navegação entre as paginas sem recarregar a pagina.
import ListaTimes from "./pages/ListaTimes.jsx";
//importando a pagina de lista de times.
import DetalheTime from "./pages/DetalheTime.jsx";
//importando a pagina de detalhe do time.
import BackofficeLogin from "./pages/BackofficeLogin.jsx";
//imporntando a pagina de login do backoffice.
import BackofficeTimes from "./pages/BackofficeTimes.jsx";
// importando a pagina de gerenciamento de times do backoffice.

//componente princiapal da aplicaçáo
function App() {
  return (
    <div //container geral da aplicaçáo
      style={{
        background: 'url("/fundo.png") center/cover fixed', //imagem de fundo, center certraliza a imagem, cover cobre toda a tela, fixed fundo fixo.
        minHeight: "100vh", //altura minima da tela
        width: "100vw", //largura total da tela
        position: "relative", //posiçáo relativa para os elementos filhos.
        overflowY: "auto", //barra de rolagem vertical automãtica. se for maior ativo scroll.
      }}
    > 
      {/* Overlays */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100" //vai o div cobrir toda a tela.
        style={{
          pointerEvents: "none", //desativa eventos de ponteiros para esse div.
          zIndex: 1, //define a ordem de empilhamento.
          backgroundColor: "rgba(0,0,0,0.75)", // escurece o fundo.
        }}
      />
      {/* 2. Overlays */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          pointerEvents: "none", //desativa eventos de ponteiros.
          zIndex: 2, //ordem de empilhamento.
          background: 
            "linear-gradient(to bottom, rgba(0,0,0,0.75), rgba(0,0,0,0.6), rgba(0,0,0,0.9))", //degrade para o fundo.
        }}
      />

      {/* Navbar */}
      <nav
        className="navbar navbar-dark px-4" //navbar do bootstrap.
        style={{
          position: "absolute", //posição absoluta para ficar no topo.
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10, //garantir que fique acima dos outros elementos.
          background: "transparent", //fundo transparente.
        }}
      >
        <Link
          to="/" //link para a pagina inicial.
          className="navbar-brand fw-bold fs-3" //estilos do bootstrap para o marca do navbar.
          style={{ color: "#90EE90" }} //cor personalizada para o texto.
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

//temos uma layout basicom com dois ooverlays.
///um navbar simples com links para a pagina inicial e para o backoffice.
//abaixo temos visual mais complexo com rotas para diferentes paginas da aplicação.
// essas são os urls 
// "/" para as lista de times
// "/time/:xtId" para os detalhes do time
// "/admin/login" para o login do backoffice
// "/admin/times" para o painel de gerenciamento de times do backoffice.