import "./SideBar.css";

function SideBar({ menuAberto, setCategoriaSelecionada }) {
  return (
    <div className={`sidebar ${menuAberto ? "ativa" : ""}`}>

      <button
        className="botao-categoria"
        onClick={() => setCategoriaSelecionada("Frutas")}
      >
        Frutas
      </button>

      <button
        className="botao-categoria"
        onClick={() => setCategoriaSelecionada("Verduras")}
      >
        Verduras
      </button>

      <button
        className="botao-categoria"
        onClick={() => setCategoriaSelecionada("Temperos")}
      >
        Temperos
      </button>

      <button
        className="botao-categoria"
        onClick={() => setCategoriaSelecionada("Outros")}
      >
        Outros
      </button>

    </div>
  );
}

export default SideBar;