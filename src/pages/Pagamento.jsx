import { Link, useNavigate } from "react-router-dom";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import ResumoCompra from "../components/ResumoCompra";
import usePagamento from "../hooks/usePagamento";
import useCarrinho from "../hooks/useCarrinho";
import { limparNumeroCartao, cartaoComDigitosIguais } from "../utils/pagamento";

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
      navigate("/falha");
      return;
    }

    await processarPagamento(dados);
    limparCarrinho();
    navigate("/sucesso");
  }

  return (
    <main className="pagamento">
      <h1>Finalizar compra</h1>

      <div className="pagamento__layout">
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Dados de pagamento
            </Typography>

            {processando && (
              <Alert severity="info" sx={{ mb: 2 }}>
                Processando compra...
              </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              <fieldset disabled={processando} className="pagamento__fieldset">
                <div className="campo-teste">
                  <label htmlFor="titular">Titular do cartão</label>

                  <input
                    id="titular"
                    type="text"
                    autoComplete="cc-name"
                    {...register("titular")}
                  />

                  {errors.titular && (
                    <p role="alert">{errors.titular.message}</p>
                  )}
                </div>

                <div className="campo-teste">
                  <label htmlFor="cartao">Número do cartão</label>
                  <input
                    id="cartao"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                    {...register("cartao")}
                  />
                  {errors.cartao && <p role="alert">{errors.cartao.message}</p>}
                </div>

                <div className="pagamento__campos">
                  <div className="campo-teste">
                    <label htmlFor="validade">Validade (MM/AA)</label>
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
                      <p role="alert">{errors.validade.message}</p>
                    )}
                  </div>

                  <div className="campo-teste">
                    <label htmlFor="cvv">CVV</label>
                    <input
                      id="cvv"
                      type="password"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      maxLength={3}
                      {...register("cvv")}
                    />
                    {errors.cvv && <p role="alert">{errors.cvv.message}</p>}
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={processando}
                  sx={{ mt: 2 }}
                >
                  {processando
                    ? "Processando compra..."
                    : "Confirmar pagamento"}
                </Button>
              </fieldset>
            </form>

            {!processando && (
              <Button component={Link} to="/carrinho" fullWidth sx={{ mt: 1 }}>
                Voltar ao carrinho
              </Button>
            )}
          </CardContent>
        </Card>

        <aside className="pagamento__resumo">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Resumo do pedido
              </Typography>

              <ResumoCompra total={valorTotal} />
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}
