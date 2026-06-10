import './Titulo.css';

import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Titulo() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  function continuarCadastro() {

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(email)) {
      alert("Digite um e-mail válido.");
      return;
    }

    localStorage.setItem(
      "emailCadastro",
      email
    );

    navigate("/cadastro");
  }

  return (
    <div className='app'>

      <div className='topo'>

        <div className='conteudo-topo'>

          <div className='lado-esquerdo'>

            <span className='nome'>
              AllFood
            </span>

            <span className='subtitulo-esquerda'>
              O mercado sustentável do futuro
            </span>

          </div>

          <div className='lado-direito'>

            <div className='card-login'>

              <div className='meio1'>

                <span className='conta'>
                  Criar uma conta
                </span>

                <span className='email'>
                  Insira seu e-mail para se cadastrar
                </span>

              </div>

              <div className='meio2'>

                <input
                  type='email'
                  placeholder='email@dominio.com'
                  className='caixa-texto'
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                />

              </div>

              <div className='meio-botao'>

                <button
                  className='botao-verde'
                  onClick={continuarCadastro}
                >
                  Continuar
                </button>

              </div>

              <div className='outra-opcao'>
                <span>ou</span>
              </div>

              <div className='botao-google'>

                <button className='google'>

                  <FcGoogle className='google-icon' />

                  <span className='google-text'>
                    Continuar com Google
                  </span>

                </button>

              </div>

              <div className='botao-apple'>

                <button className='apple'>

                  <FaApple className='apple-icon' />

                  <span className='apple-text'>
                    Continuar com Apple
                  </span>

                </button>

              </div>

              <div className='login-direto'>

                <span>
                  Já tem uma conta? Faça login
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Titulo;