// componente da tela de login do backoffice
import { useState } from "react";
// importando o hook useState do React para gerenciar estado local.
import { useNavigate } from "react-router-dom";
// importando o hook useNavigate do react-router-dom para navegação.

function BackofficeLogin() {
    // componente funcional BackofficeLogin
    const [cred, setCred] = useState({ user: "", pass: "" }); // estado local para armazenar as credenciais de login.
    const [erro, setErro] = useState(""); // estado local para armazenar mensagens de erro.
    const navigate = useNavigate(); // hook para navegação entre rotas.
    
    // função para atualizar o estado das credenciais conforme o usuário digita.
    function handleChange(campo, valor) {
        setCred((prev) => ({ ...prev, [campo]: valor })); // atualiza o campo específico (user ou pass) com o novo valor.
    }

    // função para tratar o envio do formulário de login.
    function handleSubmit(e) {
        e.preventDefault(); // impede o comportamento padrão de recarregar a página.

        if (cred.user === "admin" && cred.pass === "1234") { // verifica se as credenciais estão corretas.
            localStorage.setItem("tokenAdmin", "ok"); // armazena um token no localStorage para indicar que o admin está logado.
            navigate("/admin/times"); // navega para a página de gerenciamento de times.
        } else {
            setErro("Credenciais inválidas"); // exibe mensagem de erro se as credenciais forem inválidas.
        }
    }

    // renderização do componente.
    return (
        <div className="container py-5 text-light"> 
            <div style={{ height: "60px" }} />

            <h2 className="mb-4">Login Backoffice</h2>

            {erro && <div className="alert alert-danger">{erro}</div>} 

            <form
                onSubmit={handleSubmit}
                className="col-12 col-sm-8 col-md-5 col-lg-4"
            >
                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input
                        className="form-control" // estilo do Bootstrap para o input
                        placeholder="admin" // placeholder do input
                        value={cred.user} // valor do input vinculado ao estado cred.user
                        onChange={(e) => handleChange("user", e.target.value)} // atualiza o estado do username conforme o usuário digita.
                    />
                </div>

                <div className="mb-3"> 
                    <label className="form-label">Password</label>
                    <input
                        className="form-control" // estilo do Bootstrap para o input
                        type="password" // tipo password para ocultar o texto digitado
                        placeholder="1234" // placeholder do input
                        value={cred.pass} // valor do input vinculado ao estado cred.pass
                        onChange={(e) => handleChange("pass", e.target.value)} // atualiza o estado da senha conforme o usuário digita.
                    />
                </div>
                <button className="btn btn-success w-100" type="submit">
                    Entrar
                </button>
            </form>
        </div>
    );
}

export default BackofficeLogin;
