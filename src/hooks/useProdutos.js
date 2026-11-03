
import { useEffect, useState } from 'react';
import { buscarProdutos } from '../services/api';

export default function useProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;

    async function carregarProdutos() {
      try {
        setCarregando(true);
        setErro('');

        const dados = await buscarProdutos();

        if (ativo) {
          setProdutos(dados);
        }
      } catch (erroRecebido) {
        if (ativo) {
          setErro(erroRecebido.message);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarProdutos();

    return () => {
      ativo = false;
    };
  }, []);

  return { produtos, carregando, erro };
}
