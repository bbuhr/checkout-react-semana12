import { Link } from "react-router-dom";

function Falha() {
  return (
    <main>
      <section aria-labelledby="titulo-falha">
        <h1 id="titulo-falha">
          tentativa de golpe
        </h1>

        <p>
          Não foi possível concluir a compra.
        </p>

        <Link to="/pagamento">
          Voltar ao pagamento
        </Link>
      </section>
    </main>
  );
}

export default Falha;