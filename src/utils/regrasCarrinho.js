
export function adicionarItemCarrinho(itens, produto) {
  if (!produto || !Number.isFinite(produto.estoque) || produto.estoque < 1) {
    return itens;
  }

  const existente = itens.find(
    (item) => String(item.id) === String(produto.id)
  );

  if (existente) {
    if (existente.quantidade >= existente.estoque) {
      return itens;
    }

    return itens.map((item) =>
      String(item.id) === String(produto.id)
        ? { ...item, quantidade: item.quantidade + 1 }
        : item
    );
  }

  return [...itens, { ...produto, quantidade: 1 }];
}

export function alterarQuantidadeCarrinho(itens, id, quantidade) {
  if (!Number.isInteger(quantidade) || quantidade < 1) {
    return itens;
  }

  return itens.map((item) => {
    if (String(item.id) !== String(id)) {
      return item;
    }

    if (!Number.isFinite(item.estoque) || item.estoque < 1) {
      return item;
    }

    return {
      ...item,
      quantidade: Math.min(quantidade, item.estoque),
    };
  });
}

export function removerItemCarrinho(itens, id) {
  return itens.filter((item) => String(item.id) !== String(id));
}

export function calcularQuantidadeTotal(itens) {
  return itens.reduce((total, item) => total + item.quantidade, 0);
}

export function calcularValorTotal(itens) {
  return itens.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  );
}
