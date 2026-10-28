
import { Link, useNavigate } from 'react-router-dom';

import ResumoCompra from '../components/ResumoCompra';
import usePagamento from '../hooks/usePagamento';
import useCarrinho from '../hooks/useCarrinho';
import {
  limparNumeroCartao,
  cartaoComDigitosIguais,
} from '../utils/pagamento';

export default function Pagamento() {
  const navigate = useNavigate();
  const { valorTotal, limparCarrinho } = useCarrinho();

  const {
    register,
    handleSubmit,
    formState: { errors },
    processando,
    processarPagamento,
  } = usePagamento();

  async function onSubmit(dados) {
    const numeroCartao = limparNumeroCartao(dados.cartao);

    if (cartaoComDigitosIguais(numeroCartao)) {
      navigate('/falha');
      return;
    }

    await processarPagamento(dados);
    limparCarrinho();
    navigate('/sucesso');
  }

  return (
    <main>
      <header>
        <h1>Pagamento</h1>
      </header>

      <ResumoCompra total={valorTotal} />

      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset disabled={processando}>
          <legend>Dados do cartão</legend>

          <div>
            <label htmlFor="titular">Titular do cartão</label>
            <input
              id="titular"
              type="text"
              autoComplete="cc-name"
              {...register('titular')}
            />
            {errors.titular && (
              <p role="alert">{errors.titular.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="cartao">Número do cartão</label>
            <input
              id="cartao"
              type="text"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="0000 0000 0000 0000"
              maxLength={19}
              {...register('cartao')}
            />
            {errors.cartao && (
              <p role="alert">{errors.cartao.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="validade">Validade (MM/AA)</label>
            <input
              id="validade"
              type="text"
              inputMode="numeric"
              autoComplete="cc-exp"
              placeholder="MM/AA"
              maxLength={5}
              {...register('validade')}
            />
            {errors.validade && (
              <p role="alert">{errors.validade.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="cvv">CVV</label>
            <input
              id="cvv"
              type="password"
              inputMode="numeric"
              autoComplete="cc-csc"
              maxLength={3}
              {...register('cvv')}
            />
            {errors.cvv && (
              <p role="alert">{errors.cvv.message}</p>
            )}
          </div>

          <button type="submit" disabled={processando}>
            {processando ? 'Processando compra...' : 'Finalizar compra'}
          </button>
        </fieldset>
      </form>

      {!processando && (
        <Link to="/carrinho">Voltar ao carrinho</Link>
      )}
    </main>
  );
}
