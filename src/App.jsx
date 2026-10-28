
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import Carrinho from './pages/Carrinho';
import Pagamento from './pages/Pagamento';
import Sucesso from './pages/Sucesso';
import Falha from './pages/Falha';
import Produtos from './pages/Produtos';
import { CarrinhoProvider } from './contexts/CarrinhoContext';
import RotaPrivada from './routes/RotaPrivada';
import DetalheProduto from './pages/DetalheProduto';

function App() {
  return (
    <CarrinhoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/produtos" replace />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/produtos/:id" element={<DetalheProduto />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route element={<RotaPrivada />}>
            <Route path="/pagamento" element={<Pagamento />} />
          </Route>
          <Route path="/sucesso" element={<Sucesso />} />
          <Route path="/falha" element={<Falha />} />
        </Routes>
      </BrowserRouter>
    </CarrinhoProvider>
  );
}

export default App;
