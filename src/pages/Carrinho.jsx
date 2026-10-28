import { Link } from "react-router-dom";

import produtos from "../data/produtos";
import ItemCarrinho from "../components/ItemCarrinho";
import ResumoCompra from "../components/ResumoCompra";
import calcularTotal from "../utils/carrinho";

function Carrinho() {
  const total = calcularTotal(produtos);

  return (
    <main>
      <header>
        <h1>Meu carrinho</h1>
      </header>

      <section aria-label="Produtos do carrinho">
        {produtos.map((produto) => (
          <ItemCarrinho
            key={produto.id}
            produto={produto}
          />
        ))}
      </section>

      <ResumoCompra total={total} />

      <Link to="/pagamento">
        Ir para pagamento
      </Link>
    </main>
  );
}

export default Carrinho;