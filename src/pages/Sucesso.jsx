import { useEffect } from "react";
import { Link } from "react-router-dom";
import useCarrinho from "../hooks/useCarrinho";

function Sucesso() {
  const { limparCarrinho } = useCarrinho();

  useEffect(() => {
    limparCarrinho();
  }, [limparCarrinho]);

  return (
    <main>
      <section aria-labelledby="titulo-sucesso">
        <h1 id="titulo-sucesso">
          Compra realizada com sucesso!
        </h1>

        <p>
          Seu pedido foi processado corretamente.
        </p>

        <Link to="/produtos">
          Continuar comprando
        </Link>
      </section>
    </main>
  );
}

export default Sucesso;