import "./Navbar.css";

import { MdOutlineExplore } from "react-icons/md";
import { LuShoppingCart } from "react-icons/lu";
import { IoMdNotificationsOutline } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

function Navbar({
  setCategoriaSelecionada,
  pesquisa,
  setPesquisa
}) {
  function voltarHome() {
    setCategoriaSelecionada("Todos");
    setPesquisa("");
  }

  return (
    <div className="navbar">
      <span
        className="logo"
        onClick={voltarHome}
      >
        AllFood
      </span>

      <div className="icones-navbar">
        <MdOutlineExplore className="icone-navbar" />

        <LuShoppingCart className="icone-navbar" />

        <IoMdNotificationsOutline className="icone-navbar" />

        <CgProfile className="icone-navbar" />
      </div>

      <input
        className="input-pesquisa"
        type="text"
        placeholder="Pesquisar produto..."
        value={pesquisa}
        onChange={(e) =>
          setPesquisa(e.target.value)
        }
      />
    </div>
  );
}

export default Navbar;