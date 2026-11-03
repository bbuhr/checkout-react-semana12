import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";

import { CarrinhoProvider } from "./contexts/CarrinhoContext";

const Produtos = lazy(() => import("./pages/Produtos"));
const DetalheProduto = lazy(() => import("./pages/DetalheProduto"));
const Carrinho = lazy(() => import("./pages/Carrinho"));
const Pagamento = lazy(() => import("./pages/Pagamento"));
const Sucesso = lazy(() => import("./pages/Sucesso"));
const Falha = lazy(() => import("./pages/Falha"));
const NaoEncontrada = lazy(() => import("./pages/NaoEncontrada"));

import RotaPrivada from "./routes/RotaPrivada";
import Layout from "./components/templates/Layout";

function App() {
  return (
    <CarrinhoProvider>
      <BrowserRouter>
        <Suspense
          fallback={
            <main>
              <p>Carregando página...</p>
            </main>
          }
        >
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
        </Suspense>
      </BrowserRouter>
    </CarrinhoProvider>
  );
}

export default App;
