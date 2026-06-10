import "./ProductCard.css";

function ProductCard(props){

    return(
        <div className="card">

            <img
                src={props.imagem}
                alt={props.nome}
                className="imagem"
            />

            <span className="nome-produto">
                {props.nome}
            </span>

            <span className="preco">
                {props.preco}
            </span>

            <button className="botao-card">
                Comprar
            </button>

        </div>
    );
}

export default ProductCard;