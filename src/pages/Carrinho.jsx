import { Link } from "react-router-dom";
import {
  Button,
  Card,
  CardContent,
  IconButton,
  Typography,
} from "@mui/material";

import useCarrinho from "../hooks/useCarrinho";
import formatarMoeda from "../utils/formatarMoeda";

export default function Carrinho() {
  const { itens, alterarQuantidade, removerItem, valorTotal } = useCarrinho();

  if (itens.length === 0) {
    return (
      <main className="carrinho">
        <h1>Meu carrinho</h1>

        <Card className="carrinho-vazio">
          <CardContent>
            <Typography variant="h6">Seu carrinho está vazio.</Typography>

            <Typography color="text.secondary">
              Adicione produtos para continuar sua compra.
            </Typography>

            <Button
              component={Link}
              to="/produtos"
              variant="contained"
              sx={{ mt: 2 }}
            >
              Explorar produtos
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="carrinho">
      <h1>Meu carrinho</h1>

      <div className="carrinho__layout">
        <section className="carrinho__itens" aria-label="Produtos do carrinho">
          {itens.map((item) => (
            <Card key={item.id} className="item-carrinho">
              <img src={item.imagem} alt={item.nome} loading="lazy" />

              <CardContent className="item-carrinho__conteudo">
                <div>
                  <Typography variant="h6">{item.nome}</Typography>

                  <Typography color="text.secondary">
                    Preço unitário: {formatarMoeda(item.preco)}
                  </Typography>

                  <Typography fontWeight="bold">
                    Subtotal: {formatarMoeda(item.preco * item.quantidade)}
                  </Typography>
                </div>

                <div className="item-carrinho__acoes">
                  <span>Quantidade:</span>

                  <div className="controle-quantidade">
                    <IconButton
                      aria-label={`Diminuir quantidade de ${item.nome}`}
                      disabled={item.quantidade <= 1}
                      onClick={() =>
                        alterarQuantidade(item.id, item.quantidade - 1)
                      }
                    >
                      −
                    </IconButton>

                    <Typography component="span">{item.quantidade}</Typography>

                    <IconButton
                      aria-label={`Aumentar quantidade de ${item.nome}`}
                      disabled={item.quantidade >= item.estoque}
                      onClick={() =>
                        alterarQuantidade(item.id, item.quantidade + 1)
                      }
                    >
                      +
                    </IconButton>
                  </div>

                  <Button
                    color="error"
                    variant="outlined"
                    size="small"
                    onClick={() => removerItem(item.id)}
                  >
                    Remover
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        <aside className="carrinho__resumo">
          <Card>
            <CardContent>
              <Typography variant="h6">Resumo da compra</Typography>

              <Typography color="text.secondary">
                {itens.reduce((total, item) => total + item.quantidade, 0)}{" "}
                unidade(s)
              </Typography>

              <Typography variant="h5" fontWeight="bold" sx={{ my: 2 }}>
                {formatarMoeda(valorTotal)}
              </Typography>

              <Button
                component={Link}
                to="/pagamento"
                variant="contained"
                fullWidth
              >
                Finalizar compra
              </Button>

              <Button
                component={Link}
                to="/produtos"
                variant="text"
                fullWidth
                sx={{ mt: 1 }}
              >
                Continuar comprando
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}
