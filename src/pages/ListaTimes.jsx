import { useState, useEffect } from "react";
//useState é um funcão que permite criar estados nos componenretes react.
//useEffect é uma função que permite criarmos efeitos nos componentes react.
import { useNavigate } from "react-router-dom";
//utilizamos o useNavigate para nevegar entrar paginas.
import axios from "axios";
//iremos usar o axios para fazer requisoções HTTP. em vez de usar o fetch.

const S_TIMES_URL =
    "https://api.sheety.co/2825b77e17e40123d46884577780eecb/primeiraLiga/times";
//nossa constante que vai ao sheety buscar os dados dos times.
const POR_PAGINA = 6;
//numeração exigida por paginas. 

//nosso componente funcional listaTimes. (construão da interface).
function ListaTimes() {
    const [times, setTimes] = useState([]);
    //constante para os times que vem da API. (Set atualizado o mesmo)
    const [loading, setLoading] = useState(true);
    //constante para o estado de carregamento. 
    const [erro, setErro] = useState("");//string vazia, é considerado sem erro.
    //constante para o estado de erro. (Set atualizado o mesmo)
    const [termo, setTermo] = useState("");
    //constante para a pesquina dos times. (Set atualizado o mesmo)
    const [pagina, setPagina] = useState(1);
    //constante para a paginação. (Set atualizado o mesmo)

    //constante para navegar entre paginas. estamos a usar o hook do inicio do codigo.
    const navigate = useNavigate();
    //hook que carrega os times da API quando o componente é montado.

    useEffect(() => {
        //(função)
        const carregarTimes = async () => {
            //async significa que a funcão é assincrona. 
            //nao acontece imediatamente e não boqueai o resto do codigo.
            try {
                //vai executar o codigo. se der erro ele pula logo par ao catch.
                const resp = await axios.get(S_TIMES_URL);
                //await ela faz o codigo esperar a resosta da requisição.
                //Axios já devolve JSON em resp.data
                setTimes(resp.data.times || []);
                //atualiza o estado dos times com os dados recebidos da API.
            } catch (e) {
                //se der erro ele cai aqui.
                console.error(e);
                //imprimir o erro no console.
                setErro("Erro ao carregar times.");
                //mensagem de erro para o usuario.
            } finally {
                //finaliza o processo, independente do resultado.
                setLoading(false);
            }
        };

        carregarTimes();
        //chama a função para carregar os times.
    }, []);
    //[] o array vazio mostra que o efeito só é executado uma vez.

    //o "if" iremos usar para quando o dados inda estiver a carregar,
    //aparecer um spinner de carregamento, somente depois mostrar os dados.
    if (loading) {
        //const que declaramos no inicio do codigo.
        //o loading tem que ser true para entrar aqui.
        //sabemos que o loading é true quando o componente é montado.
        //fazendo assim que sempre no inicio estara carregando os dados.
        return (
            <div className="container py-5 text-center text-light">
                <div className="spinner-border text-danger" />
                <p className="mt-3">Carregando...</p>
            </div>
        );
    }

    //o "if" iremos ussar para mostrrar uma mensagem de erro caso tenhamos algum problema.
    if (erro) {
        //const que declaramos no inicio do codigo.
        //se o erro não for string vazia, ele entra aqui.
        //em javasscrit o string vazia é considerado false.
        return (
            <div className="container py-5">
                <div className="alert alert-danger">{erro}</div>
            </div>
        );
    }

    //filtro dos times baseados no termo de pesquiasa.
    const termoLower = termo.toLowerCase();
    //const termo que declaramos no inicio do codigo.
    //e vamos converter o termo para minusculo, para não termos problemas.
    const timesFiltrados = times.filter((t) =>
        //usamos o filter() para filtrar os times. "t" irá representar o filtro.
        t.times?.toLowerCase().includes(termoLower)
        //"?." -> optional chainning. verifica se o t.times existe. assim o codigo não quebra.
        //toLowerCase() -> converte o nome do time em minusculo.
        //includes () -> verifica se o nome do time inclui o termo pesquisado.
        //includes, vai fazer como que quando o usuario digitar uma parte do nome,
        //ja apareça alguns times que contenham aquela parte do nome.
    );

    //como foi solicitado que iremos tem somete 6 times por pagina, 
    //temos que fazer a paginação.
    const totalPaginas = Math.max(
        1,
        //1 é o valor minimo que a paginação pode ter.
        Math.ceil(timesFiltrados.length / POR_PAGINA)
        //math.ceil -> arredinda para cima o numero.
        //timesFiltrados.length -> pega o total de times filtrados.
        //dividido por POR_PAGINA -> que é a constante que declaramos no inicio do codigo.
    );

    const inicio = (pagina - 1) * POR_PAGINA;
    //const declarada para calcular o inicio dos times a serem exibidos.
    const timesDaPagina = timesFiltrados.slice(inicio, inicio + POR_PAGINA);
    //slice -> retorna uma copia de uma parte do array.

    //funçáo para lidar com a mudança no campo de pesquisa.
    const handlePesquisar = (e) => {
        setTermo(e.target.value);
        setPagina(1);
        //sempre que o usuario pesquisar algo, a pagina volta para 1.
    };
    //funçáo que lida com o efeito de houver nos cards dos times.
    const handleCardHover = (e, scale) => {
        e.currentTarget.style.transform = `scale(${scale})`;
        //transform -> propriedade CSS que permite aplicar transformaçóes 2D ou 3D.
    };

    return (
        //Retorno do componente funcional.
        <div className="text-light pb-5">
            {/* espaçamento para não ficar atrás da navbar */}
            <div style={{ height: "60px" }} />
            <div className="container py-4">
                {/* centralica o conteudo. */}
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

                {/*se não houver times, filtrados mostra essa mensagem */}
                {timesFiltrados.length === 0 && (
                    <p className="text-muted">
                        Nenhum time encontrado para &quot;{termo}&quot;.
                        {/*&quot; -> aspas duplas em html.*/}
                    </p>
                )}
                {/*grid dos times */}
                <div className="row g-3">
                    {timesDaPagina.map((time) => ( //map() -> percorre o array e retorna um novo array. (para cada time ele cria um card).
                        <div key={time.xtId} className="col-6 col-sm-4 col-md-4"> 
                            <div
                                className="position-relative rounded shadow-lg" //classe do bootstrap para deixar o card com sombra e bordas arredondadas.
                                style={{
                                    overflow: "hidden", //esconde qaulquer coisa que ultrapasse os limites do card.
                                    cursor: "pointer", //muda o cursor para indicar que é clicavel. (Mãozinha).
                                    height: "260px", //altura fixa para os cards.
                                    transition: "transform 0.25s ease", //animação suave ao aplicar a transformação de escala.
                                }}
                                onClick={() => navigate(`/time/${time.xtId}`)} //navega para a pagina do time ao clicar no card-
                                onMouseEnter={(e) => handleCardHover(e, 1.1)}//aumenta o card ao passar o mouse por cima.
                                onMouseLeave={(e) => handleCardHover(e, 1)} //volta ao tamanho original quando o mouse sai de cima do card.
                            >
                                <img
                                    src={time.imagens} //URL da imagem vinda do API.
                                    alt={time.times} // texto alternativo com o nome do time.
                                    className="w-100 h-100" //largura e altura 100% do card.
                                    style={{ //estilos adicionais para a imagem.
                                        objectFit: "cover", //faz a imagem cobrir todo o card, cortando o que ultrapassar.
                                        filter: "brightness(85%)", // escurece um pouco a imagem para melhorar a visibilidade do texto-
                                    }}
                                />

                                <div
                                    className="position-absolute bottom-0 start-0 w-100" //posiciona o nome do time no rodapé do card.
                                    style={{ //estilos adicionais para o nome do time.
                                        padding: "6px 10px", //espaçamento interno.
                                        background:
                                            "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0))", //gradiente de fundo para melhorar o contraste do texto.
                                        fontWeight: "bold", //negrito.
                                        fontSize: "1rem", //tamanho da fonte.
                                        textAlign: "center", //centralizar o texto.
                                    }}
                                >
                                    {time.times} {/*exibe o nome do time.*/}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                    {/*botoes de paginação */}
                {timesFiltrados.length > 0 && (
                    <div className="d-flex justify-content-center gap-3 mt-4">
                        <button
                            className="btn btn-outline-light"
                            disabled={pagina === 1} //desabilita o botão se estiver na primeira pagina.
                            onClick={() => setPagina((p) => p - 1)} //volta uma pagina ao clicar no botão.
                        >
                            {/*texto do botão */}
                            ⬅ Anterior 
                        </button> 

                        <span className="fw-bold text-light">
                            Página {pagina} de {totalPaginas}
                        </span>

                        <button
                            className="btn btn-outline-light" 
                            disabled={pagina === totalPaginas} //desabilita o botão se estiver na ultima pagina.
                            onClick={() => setPagina((p) => p + 1)} //avança uma pagina ao clicar no botão.
                        >
                            {/*texto do botão*/}
                            Próxima ➜
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ListaTimes;
//permitir importar esse componente em outros arquivos.


//Resumo:
//
