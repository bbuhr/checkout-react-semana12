
export function filtrarProdutos(produtos, termo) {
  const busca = termo.trim().toLocaleLowerCase('pt-BR');

  if (!busca) {
    return produtos;
  }

  return produtos.filter((produto) =>
    produto.nome.toLocaleLowerCase('pt-BR').includes(busca)
  );
}
