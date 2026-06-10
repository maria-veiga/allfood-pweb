import "./Perfil.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Perfil() {
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const dados = localStorage.getItem("usuario");

    if (dados) {
      setUsuario(JSON.parse(dados));
    }
  }, []);

  function sair() {
    localStorage.removeItem("usuario");
    navigate("/");
  }

  return (
    <div className="perfil">
      <div className="card-perfil">
        <h1 className="titulo-perfil">
          Meu Perfil
        </h1>

        {usuario ? (
          <>
            <div className="info-perfil">
              <strong>Email:</strong> {usuario.email}
            </div>

            <button
              className="botao-sair"
              onClick={sair}
            >
              Sair
            </button>
          </>
        ) : (
          <p>Nenhum usuário cadastrado.</p>
        )}
      </div>
    </div>
  );
}

export default Perfil;