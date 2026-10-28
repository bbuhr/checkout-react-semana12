
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import ProdutoCard from '../components/molecules/ProdutoCard';
import useProdutos from '../hooks/useProdutos';
import useCarrinho from '../hooks/useCarrinho';
import { filtrarProdutos } from '../utils/busca';

export default function Produtos() {
  const [termo, setTermo] = useState('');
  const { produtos, carregando, erro } = useProdutos();
  const { adicionarItem, quantidadeTotal } = useCarrinho();

  const produtosFiltrados = useMemo(
    () => filtrarProdutos(produtos, termo),
    [produtos, termo]
  );

  if (carregando) {
    return <main><p>Carregando produtos...</p></main>;
  }

  if (erro) {
    return (
      <main>
        <p role="alert">{erro}</p>
        <button type="button" onClick={() => window.location.reload()}>
          Tentar novamente
        </button>
      </main>
    );
  }

  return (
    <main className="catalogo">
      <header className="catalogo__cabecalho">
        <h1>Catálogo de produtos</h1>
        <Link to="/carrinho">
          Carrinho ({quantidadeTotal})
        </Link>
      </header>

      <label htmlFor="busca-produtos">Buscar produto</label>
      <input
        id="busca-produtos"
        type="search"
        value={termo}
        onChange={(evento) => setTermo(evento.target.value)}
        placeholder="Digite o nome do produto"
      />

      {produtosFiltrados.length === 0 ? (
        <section>
          <p>Nenhum produto encontrado</p>
          {termo && (
            <button type="button" onClick={() => setTermo('')}>
              Limpar busca
            </button>
          )}
        </section>
      ) : (
        <section className="catalogo__produtos">
          {produtosFiltrados.map((produto) => (
            <ProdutoCard
              key={produto.id}
              produto={produto}
              aoAdicionar={adicionarItem}
            />
          ))}
        </section>
      )}
    </main>
  );
}
