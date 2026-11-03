import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { CarrinhoProvider } from "./contexts/CarrinhoContext";

import Layout from "./components/templates/Layout";
import Produtos from "./pages/Produtos";
import DetalheProduto from "./pages/DetalheProduto";
import Carrinho from "./pages/Carrinho";
import Pagamento from "./pages/Pagamento";
import Sucesso from "./pages/Sucesso";
import Falha from "./pages/Falha";
import NaoEncontrada from "./pages/NaoEncontrada";

import RotaPrivada from "./routes/RotaPrivada";

function App() {
  return (
    <CarrinhoProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/produtos" replace />} />

            <Route path="/produtos" element={<Produtos />} />
            <Route path="/produtos/:id" element={<DetalheProduto />} />

            <Route path="/carrinho" element={<Carrinho />} />

            <Route element={<RotaPrivada />}>
              <Route path="/pagamento" element={<Pagamento />} />
            </Route>

            <Route path="/sucesso" element={<Sucesso />} />
            <Route path="/falha" element={<Falha />} />

            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CarrinhoProvider>
  );
}

export default App;
