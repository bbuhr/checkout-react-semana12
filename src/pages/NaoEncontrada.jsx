import { Link } from "react-router-dom";

export default function NaoEncontrada() {
  return (
    <main>
      <h1>Página não encontrada</h1>
      <p>A página que você procura não existe.</p>

      <Link to="/produtos">Voltar ao catálogo</Link>
    </main>
  );
}
