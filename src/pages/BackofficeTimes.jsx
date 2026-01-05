import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// URL da API
const SHEETY_TIMES_URL =
    "https://api.sheety.co/2825b77e17e40123d46884577780eecb/primeiraLiga/times";

// modelo inicial do formulário
const INITIAL_FORM = {
    xtId: "",
    times: "",
    estadio: "",
    imagens: "",
    likes: "",
};

function BackofficeTimes() {
    // estados
    const [times, setTimes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState("");
    const [form, setForm] = useState(INITIAL_FORM);
    const [editId, setEditId] = useState(null);

    const navigate = useNavigate();

    // verifica login e carrega os times
    useEffect(() => {
        const token = localStorage.getItem("tokenAdmin");
        if (token !== "ok") {
            navigate("/admin/login");
            return;
        }

        async function carregar() {
            try {
                setLoading(true);
                setErro("");

                const resp = await fetch(SHEETY_TIMES_URL);
                const data = await resp.json();

                setTimes(data.times || []);
            } catch (e) {
                console.error(e);
                setErro("Erro ao carregar times.");
            } finally {
                setLoading(false);
            }
        }

        carregar();
    }, [navigate]);

    // limpa o formulário
    function resetForm() {
        setForm(INITIAL_FORM);
        setEditId(null);
    }

    // atualiza campos do formulário
    function handleChange(campo, valor) {
        setForm((prev) => ({ ...prev, [campo]: valor }));
    }

    // salva ou edita um time
    async function handleSubmit(e) {
        e.preventDefault();

        const likesNumero = form.likes === "" ? 0 : Number(form.likes) || 0;

        const body = {
            time: {
                xtId: form.xtId,
                times: form.times,
                estadio: form.estadio,
                imagens: form.imagens,
                likes: likesNumero,
            },
        };

        try {
            setErro("");

            const method = editId ? "PUT" : "POST";
            const url = editId ? `${SHEETY_TIMES_URL}/${editId}` : SHEETY_TIMES_URL;

            await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            // limpa o formulário
            resetForm();

            // recarrega a lista
            const resp = await fetch(SHEETY_TIMES_URL);
            const data = await resp.json();
            setTimes(data.times || []);
        } catch (e) {
            console.error(e);
            setErro("Erro ao gravar time.");
        }
    }

    // preenche o formulário para edição
    function handleEdit(t) {
        setEditId(t.id);
        setForm({
            xtId: t.xtId,
            times: t.times,
            estadio: t.estadio,
            imagens: t.imagens,
            likes: t.likes ?? 0,
        });
    }

    // apaga um time
    async function handleDelete(id) {
        if (!window.confirm("Tem certeza que deseja apagar este time?")) return;

        try {
            setErro("");

            await fetch(`${SHEETY_TIMES_URL}/${id}`, { method: "DELETE" });

            const resp = await fetch(SHEETY_TIMES_URL);
            const data = await resp.json();

            setTimes(data.times || []);
        } catch (e) {
            console.error(e);
            setErro("Erro ao apagar time.");
        }
    }

    // logout
    function handleLogout() {
        localStorage.removeItem("tokenAdmin");
        navigate("/");
    }

    return (
        <div className="container py-5 text-light">
            {/* topo */}
            <div style={{ height: "60px" }} />

            {/* header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0">Backoffice - Gestão de Times</h2>
                <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                    Sair
                </button>
            </div>

            {/* erro */}
            {erro && <div className="alert alert-danger">{erro}</div>}

            {/* formulário */}
            <form onSubmit={handleSubmit} className="row g-3 mb-4">
                <div className="col-12 col-md-2">
                    <label className="form-label">xtId (ID público)</label>
                    <input
                        className="form-control"
                        placeholder="1, 2, 3..."
                        value={form.xtId}
                        onChange={(e) => handleChange("xtId", e.target.value)}
                    />
                </div>

                <div className="col-12 col-md-3">
                    <label className="form-label">Nome do time</label>
                    <input
                        className="form-control"
                        value={form.times}
                        onChange={(e) => handleChange("times", e.target.value)}
                    />
                </div>

                <div className="col-12 col-md-3">
                    <label className="form-label">Estádio</label>
                    <input
                        className="form-control"
                        value={form.estadio}
                        onChange={(e) => handleChange("estadio", e.target.value)}
                    />
                </div>

                <div className="col-12 col-md-4">
                    <label className="form-label">URL da imagem</label>
                    <input
                        className="form-control"
                        value={form.imagens}
                        onChange={(e) => handleChange("imagens", e.target.value)}
                    />
                </div>

                <div className="col-12 col-md-2">
                    <label className="form-label">Likes</label>
                    <input
                        className="form-control"
                        type="number"
                        min="0"
                        value={form.likes}
                        onChange={(e) => handleChange("likes", e.target.value)}
                    />
                </div>

                <div className="col-12">
                    <button className="btn btn-success">
                        {editId ? "Guardar alterações" : "Adicionar time"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={resetForm}
                        >
                            Cancelar edição
                        </button>
                    )}
                </div>
            </form>

            {/* tabela */}
            {loading ? (
                <div className="text-center">
                    <div className="spinner-border text-danger" />
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-dark table-striped align-middle">
                        <thead>
                            <tr>
                                <th>Imagem</th>
                                <th>xtId</th>
                                <th>Time</th>
                                <th>Estádio</th>
                                <th>Likes</th>
                                <th style={{ width: "160px" }}>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {times.map((t) => (
                                <tr key={t.id}>
                                    <td>
                                        {t.imagens && (
                                            <img
                                                src={t.imagens}
                                                alt={t.times}
                                                style={{
                                                    width: "70px",
                                                    height: "45px",
                                                    objectFit: "cover",
                                                    borderRadius: "4px",
                                                }}
                                            />
                                        )}
                                    </td>

                                    <td>{t.xtId}</td>
                                    <td>{t.times}</td>
                                    <td>{t.estadio}</td>
                                    <td>{t.likes ?? 0}</td>

                                    <td>
                                        <button
                                            className="btn btn-sm btn-warning me-2"
                                            onClick={() => handleEdit(t)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => handleDelete(t.id)}
                                        >
                                            Apagar
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {/* nenhuma linha */}
                            {times.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="text-center text-muted">
                                        Nenhum time cadastrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default BackofficeTimes;
