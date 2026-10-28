
import { useCallback, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { CarrinhoContext } from './contextoCarrinho';

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([]);

  const adicionarItem = useCallback((produto) => {
    if (produto.estoque <= 0) return;

    setItens((atuais) => {
      const existente = atuais.find(
        (item) => String(item.id) === String(produto.id)
      );

      if (existente) {
        if (existente.quantidade >= produto.estoque) {
          return atuais;
        }

        return atuais.map((item) =>
          String(item.id) === String(produto.id)
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }

      return [...atuais, { ...produto, quantidade: 1 }];
    });
  }, []);

  const alterarQuantidade = useCallback((id, quantidade) => {
    if (!Number.isInteger(quantidade) || quantidade < 1) return;

    setItens((atuais) =>
      atuais.map((item) => {
        if (String(item.id) !== String(id)) return item;

        return {
          ...item,
          quantidade: Math.min(quantidade, item.estoque),
        };
      })
    );
  }, []);

  const removerItem = useCallback((id) => {
    setItens((atuais) =>
      atuais.filter((item) => String(item.id) !== String(id))
    );
  }, []);

  const limparCarrinho = useCallback(() => {
    setItens([]);
  }, []);

  const quantidadeTotal = useMemo(
    () => itens.reduce((total, item) => total + item.quantidade, 0),
    [itens]
  );

  const valorTotal = useMemo(
    () =>
      itens.reduce(
        (total, item) => total + item.preco * item.quantidade,
        0
      ),
    [itens]
  );

  const valor = useMemo(
    () => ({
      itens,
      adicionarItem,
      alterarQuantidade,
      removerItem,
      limparCarrinho,
      quantidadeTotal,
      valorTotal,
    }),
    [
      itens,
      adicionarItem,
      alterarQuantidade,
      removerItem,
      limparCarrinho,
      quantidadeTotal,
      valorTotal,
    ]
  );

  return (
    <CarrinhoContext.Provider value={valor}>
      {children}
    </CarrinhoContext.Provider>
  );
}

CarrinhoProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
