import formatarMoeda from "../utils/formatarMoeda";

function ItemCarrinho({ produto }) {
  const subtotal = produto.precoUnitario * produto.quantidade;

  return (
    <article className="item-carrinho">
      <h2>{produto.nome}</h2>

      <p>
        Preço unitário: {formatarMoeda(produto.precoUnitario)}
      </p>

      <p>
        Quantidade: {produto.quantidade}
      </p>

      <p>
        Subtotal: {formatarMoeda(subtotal)}
      </p>
    </article>
  );
}

export default ItemCarrinho;