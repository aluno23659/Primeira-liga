import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

// URL dos dados dos times
const SHEETY_TIMES_URL =
    "https://api.sheety.co/2825b77e17e40123d46884577780eecb/primeiraLiga/times";

// URL das descrições dos times
const SHEETY_DESCRICAO_URL =
    "https://api.sheety.co/2825b77e17e40123d46884577780eecb/primeiraLiga/descricao";

// chave para guardar likes no localStorage
const LOCAL_STORAGE_KEY = "likedTimes";

// lê os times curtidos do localStorage
function getLikedTimes() {
    try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.map(String) : [];
    } catch {
        return [];
    }
}

// salva um like no localStorage
function saveLikedTime(xtIdStr) {
    const current = getLikedTimes();
    if (!current.includes(xtIdStr)) {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([...current, xtIdStr]));
    }
}

// remove um like do localStorage
function removeLikedTime(xtIdStr) {
    const current = getLikedTimes();
    localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify(current.filter((id) => id !== xtIdStr))
    );
}

function DetalheTime() {
    // pega o ID da rota
    const { xtId } = useParams();
    const xtIdStr = String(xtId);

    // estados do componente
    const [time, setTime] = useState(null);
    const [descricao, setDescricao] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState("");
    const [jaCurtiu, setJaCurtiu] = useState(false);
    const [likeLoading, setLikeLoading] = useState(false);

    // carrega dados ao abrir a página
    useEffect(() => {
        async function load() {
            setLoading(true);
            setErro("");

            try {
                // busca times e descrições ao mesmo tempo
                const [tResp, dResp] = await Promise.all([
                    fetch(SHEETY_TIMES_URL),
                    fetch(SHEETY_DESCRICAO_URL),
                ]);

                const tData = await tResp.json();
                const dData = await dResp.json();

                const listaTimes = tData.times || [];
                const listaDescricao = dData.descricao || [];

                // encontra o time pelo ID
                const timeEncontrado = listaTimes.find(
                    (x) => String(x.xtId) === xtIdStr
                );

                // encontra a descrição pelo ID
                const descEncontrada = listaDescricao.find(
                    (x) => String(x.xtId) === xtIdStr
                );

                // se não achar o time
                if (!timeEncontrado) {
                    setErro("Time não encontrado.");
                    setTime(null);
                } else {
                    // garante que likes é número
                    const likes = Number(timeEncontrado.likes ?? 0);
                    setTime({ ...timeEncontrado, likes });

                    // verifica like no localStorage
                    const likedLocal = getLikedTimes().includes(xtIdStr);

                    if (likes === 0 && likedLocal) {
                        removeLikedTime(xtIdStr);
                        setJaCurtiu(false);
                    } else {
                        setJaCurtiu(likedLocal);
                    }
                }

                // define a descrição
                setDescricao(descEncontrada || null);
            } catch (e) {
                console.error(e);
                setErro("Erro ao carregar detalhes.");
            } finally {
                setLoading(false);
            }
        }

        load();
    }, [xtIdStr]);

    // botão de like
    async function handleLike() {
        if (!time?.id || jaCurtiu) return;

        setLikeLoading(true);

        const novoLikes = Number(time.likes ?? 0) + 1;
        const body = { time: { likes: novoLikes } };

        try {
            // atualiza o like na API
            const resp = await fetch(`${SHEETY_TIMES_URL}/${time.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            if (!resp.ok) return;

            // atualiza no estado
            setTime((prev) => (prev ? { ...prev, likes: novoLikes } : prev));

            // salva no localStorage
            saveLikedTime(xtIdStr);
            setJaCurtiu(true);
        } catch (e) {
            console.error(e);
        } finally {
            setLikeLoading(false);
        }
    }

    // tela de carregamento
    if (loading) {
        return (
            <div className="container py-5 text-center text-light">
                <div className="spinner-border text-danger" />
            </div>
        );
    }

    // se não encontrou o time
    if (!time) {
        return (
            <div className="container py-5 text-light">
                <div className="alert alert-danger mb-3">
                    {erro || "Time não encontrado."}
                </div>
                <Link to="/" className="btn btn-outline-light">
                    ⬅ Voltar
                </Link>
            </div>
        );
    }

    // conteúdo principal
    return (
        <div className="container py-5 text-light">
            <div style={{ height: "60px" }} />

            <Link to="/" className="btn btn-outline-light mb-4">
                ⬅ Voltar
            </Link>

            <div className="row g-4">
                <div className="col-12 col-md-4">
                    {/* imagem do time */}
                    <img
                        src={time.imagens}
                        alt={time.times}
                        className="w-100 rounded shadow-lg"
                        style={{ height: "350px", objectFit: "cover" }}
                    />
                </div>

                <div className="col-12 col-md-8">
                    {/* nome do time */}
                    <h1 className="fw-bold mb-3">{time.times}</h1>

                    {/* estádio */}
                    <p className="text-warning mb-2">
                        <strong>Estádio:</strong> {time.estadio}
                    </p>

                    {/* likes */}
                    <div className="d-flex align-items-center gap-3 mb-3">
                        <span className="text-info">
                            <strong>Likes:</strong> {time.likes ?? 0}
                        </span>

                        <button
                            className="btn btn-outline-light btn-sm"
                            onClick={handleLike}
                            disabled={likeLoading || jaCurtiu}
                        >
                            {likeLoading
                                ? "A registar..."
                                : jaCurtiu
                                    ? "👍🏻 Já deste like"
                                    : "👍🏻 Like"}
                        </button>
                    </div>

                    <hr className="border-secondary" />

                    {/* descrição */}
                    <h4 className="fw-bold">Descrição</h4>
                    <p className="fs-5 mt-2">
                        {descricao?.descricaoTimes || "Sem descrição disponível."}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default DetalheTime;
