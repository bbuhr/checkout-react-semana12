import { Link } from "react-router-dom";

function Sucesso() {
  return (
    <main>
      <section aria-labelledby="titulo-sucesso">
        <h1 id="titulo-sucesso">
          Compra realizada com sucesso!
        </h1>

        <p>
          Seu pedido foi processado corretamente.
        </p>

        <Link to="/">
          Voltar ao carrinho
        </Link>
      </section>
    </main>
  );
}

export default Sucesso;