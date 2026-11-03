const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function buscarProdutos() {
  try {
    const resposta = await fetch(`${API_URL}/produtos`);

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar os produtos.");
    }

    return await resposta.json();
  } catch {
    throw new Error(
      "Não foi possível carregar os produtos. Verifique se a API está funcionando.",
    );
  }
}

export async function buscarProdutoPorId(id) {
  try {
    const resposta = await fetch(
      `${API_URL}/produtos/${encodeURIComponent(id)}`,
    );

    if (resposta.status === 404) {
      return null;
    }

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar o produto.");
    }

    return await resposta.json();
  } catch {
    throw new Error(
      "Não foi possível carregar o produto. Verifique se a API está funcionando.",
    );
  }
}
