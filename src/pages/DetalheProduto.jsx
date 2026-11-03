import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { buscarProdutoPorId } from "../services/api";
import useCarrinho from "../hooks/useCarrinho";
import formatarMoeda from "../utils/formatarMoeda";

export default function DetalheProduto() {
  const { id } = useParams();
  const { adicionarItem } = useCarrinho();

  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [naoEncontrado, setNaoEncontrado] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function carregarProduto() {
      setCarregando(true);
      setErro("");
      setNaoEncontrado(false);
      setProduto(null);

      try {
        const resultado = await buscarProdutoPorId(id);

        if (!ativo) return;

        if (!resultado) {
          setNaoEncontrado(true);
        } else {
          setProduto(resultado);
        }
      } catch (erroRecebido) {
        if (ativo) {
          setErro(erroRecebido.message);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarProduto();

    return () => {
      ativo = false;
    };
  }, [id]);

  if (carregando) {
    return (
      <main>
        <p>Carregando produto...</p>
      </main>
    );
  }

  if (erro) {
    return (
      <main>
        <p role="alert">{erro}</p>
        <Link to="/produtos">Voltar aos produtos</Link>
      </main>
    );
  }

  if (naoEncontrado || !produto) {
    return (
      <main>
        <h1>Produto não encontrado</h1>
        <Link to="/produtos">Voltar aos produtos</Link>
      </main>
    );
  }

  return (
    <main className="detalhe-produto">
      <Link to="/produtos">Voltar aos produtos</Link>

      <article>
        <img
          src={produto.imagem}
          alt={produto.nome}
          className="detalhe-produto__imagem"
        />

        <div>
          <p>{produto.categoria}</p>
          <h1>{produto.nome}</h1>
          <p>{produto.descricao}</p>
          <p>{formatarMoeda(produto.preco)}</p>
          <p>Estoque disponível: {produto.estoque}</p>

          <button
            type="button"
            disabled={produto.estoque <= 0}
            onClick={() => adicionarItem(produto)}
          >
            {produto.estoque <= 0 ? "Sem estoque" : "Adicionar ao carrinho"}
          </button>

          <p>
            <Link to="/carrinho">Ver carrinho</Link>
          </p>
        </div>
      </article>
    </main>
  );
}
