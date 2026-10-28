import { Navigate, Outlet } from 'react-router-dom';
import useCarrinho from '../hooks/useCarrinho';

export default function RotaPrivada() {
  const { itens } = useCarrinho();

  if (itens.length === 0) {
    return <Navigate to="/carrinho" replace />;
  }

  return <Outlet />;
}
