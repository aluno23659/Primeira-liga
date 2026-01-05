import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const SHEETY_TIMES_URL =
    "https://api.sheety.co/2825b77e17e40123d46884577780eecb/primeiraLiga/times";

const SHEETY_DESCRICAO_URL =
    "https://api.sheety.co/2825b77e17e40123d46884577780eecb/primeiraLiga/descricao";

const LOCAL_STORAGE_KEY = "likedTimes";

function getLikedTimes() {
    try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.map(String) : [];
    } catch {
        return [];
    }
}

function saveLikedTime(xtIdStr) {
    const current = getLikedTimes();
    if (!current.includes(xtIdStr)) {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([...current, xtIdStr]));
    }
}

function removeLikedTime(xtIdStr) {
    const current = getLikedTimes();
    localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify(current.filter((id) => id !== xtIdStr))
    );
}

function DetalheTime() {
    const { xtId } = useParams();
    const xtIdStr = String(xtId);

    const [time, setTime] = useState(null);
    const [descricao, setDescricao] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState("");
    const [jaCurtiu, setJaCurtiu] = useState(false);
    const [likeLoading, setLikeLoading] = useState(false);

    useEffect(() => {
        async function load() {
            setLoading(true);
            setErro("");

            try {
                const [tResp, dResp] = await Promise.all([
                    fetch(SHEETY_TIMES_URL),
                    fetch(SHEETY_DESCRICAO_URL),
                ]);

                const tData = await tResp.json();
                const dData = await dResp.json();

                const listaTimes = tData.times || [];
                const listaDescricao = dData.descricao || [];

                const timeEncontrado = listaTimes.find(
                    (x) => String(x.xtId) === xtIdStr
                );
                const descEncontrada = listaDescricao.find(
                    (x) => String(x.xtId) === xtIdStr
                );

                if (!timeEncontrado) {
                    setErro("Time não encontrado.");
                    setTime(null);
                } else {
                    const likes = Number(timeEncontrado.likes ?? 0);
                    setTime({ ...timeEncontrado, likes });

                    const likedLocal = getLikedTimes().includes(xtIdStr);

                    if (likes === 0 && likedLocal) {
                        removeLikedTime(xtIdStr);
                        setJaCurtiu(false);
                    } else {
                        setJaCurtiu(likedLocal);
                    }
                }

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

    async function handleLike() {
        if (!time?.id || jaCurtiu) return;

        setLikeLoading(true);

        const novoLikes = Number(time.likes ?? 0) + 1;
        const body = { time: { likes: novoLikes } };

        try {
            const resp = await fetch(`${SHEETY_TIMES_URL}/${time.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            if (!resp.ok) return;

            setTime((prev) => (prev ? { ...prev, likes: novoLikes } : prev));
            saveLikedTime(xtIdStr);
            setJaCurtiu(true);
        } catch (e) {
            console.error(e);
        } finally {
            setLikeLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="container py-5 text-center text-light">
                <div className="spinner-border text-danger" />
            </div>
        );
    }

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

    return (
        <div className="container py-5 text-light">
            <div style={{ height: "60px" }} />

            <Link to="/" className="btn btn-outline-light mb-4">
                ⬅ Voltar
            </Link>

            <div className="row g-4">
                <div className="col-12 col-md-4">
                    <img
                        src={time.imagens}
                        alt={time.times}
                        className="w-100 rounded shadow-lg"
                        style={{ height: "350px", objectFit: "cover" }}
                    />
                </div>

                <div className="col-12 col-md-8">
                    <h1 className="fw-bold mb-3">{time.times}</h1>

                    <p className="text-warning mb-2">
                        <strong>Estádio:</strong> {time.estadio}
                    </p>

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
