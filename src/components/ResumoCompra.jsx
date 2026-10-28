import formatarMoeda from "../utils/formatarMoeda";

function ResumoCompra({ total }) {
  return (
    <section className="resumo-compra">
      <h2>Resumo da compra</h2>

      <p>
        Total: {formatarMoeda(total)}
      </p>
    </section>
  );
}

export default ResumoCompra;