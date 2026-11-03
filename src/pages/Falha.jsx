import { Link } from 'react-router-dom';

export default function Falha() {
  return (
    <main>
      <h1>tentativa de golpe</h1>
      <p>O pagamento não foi aprovado.</p>
      <Link to="/pagamento">Tentar novamente</Link>
      {' | '}
      <Link to="/carrinho">Voltar ao carrinho</Link>
    </main>
  );
}
