import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";

function formatarMoeda(valor) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

export default function ProdutoCard({ produto, aoAdicionar }) {
  const semEstoque = produto.estoque <= 0;

  return (
    <article className="produto-card">
      <img
        src={produto.imagem}
        alt={produto.nome}
        className="produto-card__imagem"
        loading="lazy"
      />

      <div className="produto-card__conteudo">
        <p className="produto-card__categoria">{produto.categoria}</p>
        <h2>{produto.nome}</h2>
        <p className="produto-card__preco">{formatarMoeda(produto.preco)}</p>

        <Link to={`/produtos/${produto.id}`}>Ver detalhes</Link>

        <Button
          variant="contained"
          fullWidth
          onClick={() => aoAdicionar(produto)}
          disabled={semEstoque}
        >
          {semEstoque ? "Sem estoque" : "Adicionar ao carrinho"}
        </Button>
      </div>
    </article>
  );
}

ProdutoCard.propTypes = {
  produto: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    nome: PropTypes.string.isRequired,
    descricao: PropTypes.string.isRequired,
    preco: PropTypes.number.isRequired,
    categoria: PropTypes.string.isRequired,
    imagem: PropTypes.string.isRequired,
    estoque: PropTypes.number.isRequired,
  }).isRequired,
  aoAdicionar: PropTypes.func.isRequired,
};
