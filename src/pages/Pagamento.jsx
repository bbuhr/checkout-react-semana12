import { Link, useNavigate } from "react-router-dom";

import produtos from "../data/produtos";
import ResumoCompra from "../components/ResumoCompra";
import usePagamento from "../hooks/usePagamento";
import {
  limparNumeroCartao,
  cartaoComDigitosIguais,
} from "../utils/pagamento";
import calcularTotal from "../utils/carrinho";

function Pagamento() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    processando,
    processarPagamento,
  } = usePagamento();

  const total = calcularTotal(produtos);

  async function onSubmit(dados) {
    const numeroCartao = limparNumeroCartao(dados.cartao);

    if (cartaoComDigitosIguais(numeroCartao)) {
      navigate("/falha");
      return;
    }

    await processarPagamento(dados);

    navigate("/sucesso");
  }

  return (
    <main>
      <header>
        <h1>Pagamento</h1>
      </header>

      <ResumoCompra total={total} />

      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset disabled={processando}>
          <legend>Dados do cartão</legend>

          <div>
            <label htmlFor="titular">
              Titular do cartão
            </label>

            <input
              id="titular"
              type="text"
              {...register("titular")}
            />

            {errors.titular && (
              <p role="alert">
                {errors.titular.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cartao">
              Número do cartão
            </label>

            <input
              id="cartao"
              type="text"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="0000 0000 0000 0000"
              maxLength={19}
              {...register("cartao")}
            />

            {errors.cartao && (
              <p role="alert">
                {errors.cartao.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="validade">
              Validade (MM/AA)
            </label>

            <input
              id="validade"
              type="text"
              inputMode="numeric"
              autoComplete="cc-exp"
              placeholder="MM/AA"
              maxLength={5}
              {...register("validade")}
            />

            {errors.validade && (
              <p role="alert">
                {errors.validade.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cvv">
              CVV
            </label>

            <input
              id="cvv"
              type="password"
              inputMode="numeric"
              autoComplete="cc-csc"
              maxLength={3}
              {...register("cvv")}
            />

            {errors.cvv && (
              <p role="alert">
                {errors.cvv.message}
              </p>
            )}
          </div>

          <button type="submit" disabled={processando}>
            {processando
              ? "Processando compra…"
              : "Finalizar compra"}
          </button>
        </fieldset>
      </form>

      {!processando && (
        <Link to="/">
          Voltar ao carrinho
        </Link>
      )}
    </main>
  );
}

export default Pagamento;