import { useCallback, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { CarrinhoContext } from "./contextoCarrinho";

import {
  adicionarItemCarrinho,
  alterarQuantidadeCarrinho,
  removerItemCarrinho,
  calcularQuantidadeTotal,
  calcularValorTotal,
} from "../utils/regrasCarrinho";

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([]);

  const adicionarItem = useCallback((produto) => {
    setItens((atuais) => adicionarItemCarrinho(atuais, produto));
  }, []);

  const alterarQuantidade = useCallback((id, quantidade) => {
    setItens((atuais) => alterarQuantidadeCarrinho(atuais, id, quantidade));
  }, []);

  const removerItem = useCallback((id) => {
    setItens((atuais) => removerItemCarrinho(atuais, id));
  }, []);

  const limparCarrinho = useCallback(() => {
    setItens([]);
  }, []);

  const quantidadeTotal = useMemo(
    () => calcularQuantidadeTotal(itens),
    [itens],
  );

  const valorTotal = useMemo(() => calcularValorTotal(itens), [itens]);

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
    ],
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
