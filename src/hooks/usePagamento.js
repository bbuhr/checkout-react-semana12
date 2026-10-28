import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { pagamentoSchema } from "../utils/pagamento";

function usePagamento() {
  const [processando, setProcessando] = useState(false);

  const form = useForm({
    resolver: zodResolver(pagamentoSchema),
    defaultValues: {
      titular: "",
      cartao: "",
      validade: "",
      cvv: "",
    },
  });

  async function processarPagamento(dados) {
    setProcessando(true);

    await new Promise((resolve) => {
      setTimeout(resolve, 2000);
    });

    setProcessando(false);

    return dados;
  }

  return {
    ...form,
    processando,
    processarPagamento,
  };
}

export default usePagamento;