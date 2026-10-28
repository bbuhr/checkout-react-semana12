function calcularTotal(produtos) {
  return produtos.reduce(
    (total, produto) =>
      total + produto.precoUnitario * produto.quantidade,
    0
  );
}

export default calcularTotal;