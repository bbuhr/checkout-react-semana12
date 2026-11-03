import { Link, NavLink } from "react-router-dom";
import useCarrinho from "../../hooks/useCarrinho";

export default function Header() {
  const { quantidadeTotal } = useCarrinho();

  return (
    <header className="header">
      <Link to="/produtos" className="header__logo">
        Minha Loja
      </Link>

      <nav aria-label="Navegação principal">
        <NavLink to="/produtos">Produtos</NavLink>

        <NavLink to="/carrinho">Carrinho ({quantidadeTotal})</NavLink>
      </nav>
    </header>
  );
}
