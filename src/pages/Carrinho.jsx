
import { Link } from 'react-router-dom';
import useCarrinho from '../hooks/useCarrinho';
import formatarMoeda from '../utils/formatarMoeda';

export default function Carrinho() {
  const {
    itens,
    alterarQuantidade,
    removerItem,
    valorTotal,
  } = useCarrinho();

  if (itens.length === 0) {
    return (
      <main>
        <h1>Meu carrinho</h1>
        <p>Seu carrinho está vazio.</p>
        <Link to="/produtos">Continuar comprando</Link>
      </main>
    );
  }

  return (
    <main>
      <header>
        <h1>Meu carrinho</h1>
      </header>

      <section aria-label="Produtos do carrinho">
        {itens.map((item) => (
          <article key={item.id} className="item-carrinho">
            <img
              src={item.imagem}
              alt={item.nome}
              width="100"
              loading="lazy"
            />

            <div>
              <h2>{item.nome}</h2>
              <p>Preço unitário: {formatarMoeda(item.preco)}</p>
              <p>
                Subtotal: {formatarMoeda(item.preco * item.quantidade)}
              </p>

              <label htmlFor={`quantidade-${item.id}`}>
                Quantidade
              </label>
              <input
                id={`quantidade-${item.id}`}
                type="number"
                min="1"
                max={item.estoque}
                value={item.quantidade}
                onChange={(evento) => {
                  const quantidade = Number(evento.target.value);

                  if (Number.isInteger(quantidade) && quantidade >= 1) {
                    alterarQuantidade(item.id, quantidade);
                  }
                }}
              />

              <button
                type="button"
                onClick={() => removerItem(item.id)}
              >
                Remover
              </button>
            </div>
          </article>
        ))}
      </section>

      <section aria-label="Resumo da compra">
        <h2>Total da compra</h2>
        <p>{formatarMoeda(valorTotal)}</p>
      </section>

      <nav aria-label="Ações do carrinho">
        <Link to="/produtos">Continuar comprando</Link>
        {' | '}
        <Link to="/pagamento">Ir para pagamento</Link>
      </nav>
    </main>
  );
}
