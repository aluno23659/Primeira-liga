import { useState, useEffect } from "react";
// useState é uma função que permite criar estados nos componentes React.
// useEffect é uma função que permite criarmos efeitos nos componentes React.
import { useNavigate } from "react-router-dom";
// utilizamos o useNavigate para navegar entre páginas.
import axios from "axios";
// iremos usar o axios para fazer requisições HTTP em vez de usar o fetch.

const S_TIMES_URL =
    "https://api.sheety.co/2825b77e17e40123d46884577780eecb/primeiraLiga/times";
// nossa constante que vai ao Sheety buscar os dados dos times.
const POR_PAGINA = 6;
// quantidade de itens exibidos por página. 

// nosso componente funcional ListaTimes (construção da interface).
function ListaTimes() {
    const [times, setTimes] = useState([]);
    // constante para os times que vêm da API (set atualiza o estado).
    const [loading, setLoading] = useState(true);
    // constante para o estado de carregamento. 
    const [erro, setErro] = useState(""); // string vazia é considerado sem erro.
    // constante para o estado de erro.
    const [termo, setTermo] = useState("");
    // constante para a pesquisa dos times.
    const [pagina, setPagina] = useState(1);
    // constante para a paginação.

    // constante para navegar entre páginas (hook do início do código).
    const navigate = useNavigate();
    // hook que carrega os times da API quando o componente é montado.

    useEffect(() => {
        const carregarTimes = async () => {
            // async significa que a função é assíncrona.
            // não acontece imediatamente e não bloqueia o resto do código.
            try {
                // tenta executar o código — se der erro, vai para o catch.
                const resp = await axios.get(S_TIMES_URL);
                // await faz o código esperar a resposta da requisição.
                // Axios já devolve JSON em resp.data
                setTimes(resp.data.times || []);
                // atualiza o estado dos times com os dados recebidos da API.
            } catch (e) {
                // se der erro, cai aqui.
                console.error(e);
                // imprime o erro no console.
                setErro("Erro ao carregar times.");
                // mensagem de erro para o usuário.
            } finally {
                // finaliza o processo, independente do resultado.
                setLoading(false);
            }
        };

        carregarTimes();
        // chama a função para carregar os times.
    }, []);
    // [] indica que o efeito é executado apenas uma vez.

    // se os dados ainda estiverem carregando, mostra um spinner.
    if (loading) {
        return (
            <div className="container py-5 text-center text-light">
                <div className="spinner-border text-danger" />
                <p className="mt-3">Carregando...</p>
            </div>
        );
    }

    // mostra uma mensagem de erro, caso exista.
    if (erro) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">{erro}</div>
            </div>
        );
    }

    // filtro dos times baseado no termo de pesquisa.
    const termoLower = termo.toLowerCase();
    const timesFiltrados = times.filter((t) =>
        // filter() percorre os times e retorna apenas os que correspondem ao termo.
        t.times?.toLowerCase().includes(termoLower)
        // ?. -> optional chaining (evita erro caso t.times não exista).
        // toLowerCase() -> converte para minúsculo.
        // includes() -> verifica se contém o termo digitado.
    );

    // paginação — apenas 6 times por página.
    const totalPaginas = Math.max(
        1,
        Math.ceil(timesFiltrados.length / POR_PAGINA)
        // Math.ceil -> arredonda para cima.
    );

    const inicio = (pagina - 1) * POR_PAGINA;
    // calcula o índice inicial dos times exibidos.
    const timesDaPagina = timesFiltrados.slice(inicio, inicio + POR_PAGINA);
    // slice -> retorna uma parte do array.

    // função para lidar com a pesquisa.
    const handlePesquisar = (e) => {
        setTermo(e.target.value);
        setPagina(1);
        // sempre volta para a página 1 ao pesquisar.
    };

    // função que lida com o efeito de hover nos cards dos times.
    const handleCardHover = (e, scale) => {
        e.currentTarget.style.transform = `scale(${scale})`;
        // transform -> aplica transformações visuais no elemento.
    };

    return (
        // retorno do componente funcional.
        <div className="text-light pb-5">
            {/* espaçamento para não ficar atrás da navbar */}
            <div style={{ height: "60px" }} />
            <div className="container py-4">
                {/* centraliza o conteúdo */}
                <h2 className="fw-bold mb-4">Times</h2>

                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Pesquisar time..."
                        value={termo}
                        onChange={handlePesquisar}
                    />
                </div>

                {/* se não houver times filtrados, mostra mensagem */}
                {timesFiltrados.length === 0 && (
                    <p className="text-muted">
                        Nenhum time encontrado para &quot;{termo}&quot;.
                        {/* &quot; -> aspas duplas em HTML */}
                    </p>
                )}

                {/* grid dos times */}
                <div className="row g-3">
                    {timesDaPagina.map((time) => (
                        // map() cria um card para cada time
                        <div key={time.xtId} className="col-6 col-sm-4 col-md-4">
                            <div
                                className="position-relative rounded shadow-lg"
                                // sombra e bordas arredondadas
                                style={{
                                    overflow: "hidden", // oculta o que passar do card
                                    cursor: "pointer", // cursor de clique
                                    height: "260px",
                                    transition: "transform 0.25s ease",
                                }}
                                onClick={() => navigate(`/time/${time.xtId}`)} // navega para a página do time
                                onMouseEnter={(e) => handleCardHover(e, 1.1)} // aumenta no hover
                                onMouseLeave={(e) => handleCardHover(e, 1)} // volta ao normal
                            >
                                <img
                                    src={time.imagens} // URL da imagem vinda da API
                                    alt={time.times} // texto alternativo
                                    className="w-100 h-100"
                                    style={{
                                        objectFit: "cover",
                                        // ocupa todo o card
                                        filter: "brightness(85%)",
                                        // escurece um pouco para destacar o texto
                                    }}
                                />

                                <div
                                    className="position-absolute bottom-0 start-0 w-100"
                                    // posiciona o nome do time no rodapé
                                    style={{
                                        padding: "6px 10px",
                                        background:
                                            "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0))",
                                        fontWeight: "bold",
                                        fontSize: "1rem",
                                        textAlign: "center",
                                    }}
                                >
                                    {time.times} {/* exibe o nome do time */}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* botões de paginação */}
                {timesFiltrados.length > 0 && (
                    <div className="d-flex justify-content-center gap-3 mt-4">
                        <button
                            className="btn btn-outline-light"
                            disabled={pagina === 1}
                            // desabilita na primeira página
                            onClick={() => setPagina((p) => p - 1)}
                        >
                            ⬅ Anterior
                        </button>

                        <span className="fw-bold text-light">
                            Página {pagina} de {totalPaginas}
                        </span>

                        <button
                            className="btn btn-outline-light"
                            disabled={pagina === totalPaginas}
                            // desabilita na última página
                            onClick={() => setPagina((p) => p + 1)}
                        >
                            Próxima ➜
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ListaTimes;
// permite importar este componente em outros arquivos.
