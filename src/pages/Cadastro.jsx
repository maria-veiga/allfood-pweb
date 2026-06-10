import "./Cadastro.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Cadastro() {

  const navigate = useNavigate();

  const [email, setEmail] = useState(
    localStorage.getItem("emailCadastro") || ""
  );

  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  function criarConta() {
    if (senha !== confirmarSenha) {
      return;
    }
  
    navigate("/home");
  }

  return (
    <div className="app">

      <div className="topo">

        <div className="conteudo-topo">

          <div className="lado-esquerdo">

            <span className="nome">
              AllFood
            </span>

            <span className="subtitulo-topo">
              O mercado sustentável do futuro
            </span>

          </div>

          <div className="lado-direito">

            <div className="card-login">

              <div className="meio1">

                <span className="conta">
                  Criar uma conta
                </span>

                <span className="email">
                  Insira as informações para concluir seu cadastro
                </span>

              </div>

              <div className="meio2">

                <input
                  type="text"
                  placeholder="Nome de usuário"
                  className="caixa-texto"
                />

              </div>

              <div className="meio2">

                <input
                  type="email"
                  placeholder="email@dominio.com"
                  className="caixa-texto"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                />

              </div>

              <div className="meio2">

                <input
                  type="password"
                  placeholder="Senha"
                  className="caixa-texto"
                  value={senha}
                  onChange={(e) =>
                    setSenha(e.target.value)
                  }
                />

              </div>

              <div className="meio2">

                <input
                  type="password"
                  placeholder="Confirmar senha"
                  className="caixa-texto"
                  value={confirmarSenha}
                  onChange={(e) =>
                    setConfirmarSenha(e.target.value)
                  }
                />

              </div>

              <div className="meio-botao">

                <button
                  className="botao-verde"
                  onClick={criarConta}
                >
                  Criar Conta
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Cadastro;