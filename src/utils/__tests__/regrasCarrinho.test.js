import { describe, expect, it } from "vitest";

import {
  adicionarItemCarrinho,
  alterarQuantidadeCarrinho,
  removerItemCarrinho,
  calcularQuantidadeTotal,
  calcularValorTotal,
} from "../regrasCarrinho";

const notebook = {
  id: 1,
  nome: "Notebook",
  preco: 3500,
  estoque: 5,
};

const mouse = {
  id: 2,
  nome: "Mouse",
  preco: 120,
  estoque: 10,
};

describe("adicionarItemCarrinho", () => {
  it("deve adicionar um novo produto com quantidade 1", () => {
    const resultado = adicionarItemCarrinho([], notebook);

    expect(resultado).toHaveLength(1);
    expect(resultado[0].quantidade).toBe(1);
  });

  it("deve incrementar a quantidade de um produto existente", () => {
    const itens = [{ ...notebook, quantidade: 1 }];

    const resultado = adicionarItemCarrinho(itens, notebook);

    expect(resultado[0].quantidade).toBe(2);
  });

  it("não deve ultrapassar o estoque disponível", () => {
    const itens = [{ ...notebook, quantidade: 5 }];

    const resultado = adicionarItemCarrinho(itens, notebook);

    expect(resultado).toEqual(itens);
  });

  it("não deve adicionar produto sem estoque", () => {
    const produto = { ...notebook, estoque: 0 };

    expect(adicionarItemCarrinho([], produto)).toEqual([]);
  });
});

describe("alterarQuantidadeCarrinho", () => {
  it("deve alterar a quantidade de um produto", () => {
    const itens = [{ ...notebook, quantidade: 1 }];

    const resultado = alterarQuantidadeCarrinho(itens, 1, 3);

    expect(resultado[0].quantidade).toBe(3);
  });

  it("deve limitar a quantidade ao estoque", () => {
    const itens = [{ ...notebook, quantidade: 1 }];

    const resultado = alterarQuantidadeCarrinho(itens, 1, 10);

    expect(resultado[0].quantidade).toBe(5);
  });

  it("não deve aceitar quantidade menor que 1", () => {
    const itens = [{ ...notebook, quantidade: 2 }];

    const resultado = alterarQuantidadeCarrinho(itens, 1, 0);

    expect(resultado).toEqual(itens);
  });

  it("não deve aceitar quantidade decimal", () => {
    const itens = [{ ...notebook, quantidade: 2 }];

    const resultado = alterarQuantidadeCarrinho(itens, 1, 1.5);

    expect(resultado).toEqual(itens);
  });

  it("não deve alterar produto inexistente", () => {
    const itens = [{ ...notebook, quantidade: 2 }];

    const resultado = alterarQuantidadeCarrinho(itens, 99, 3);

    expect(resultado).toEqual(itens);
  });
});

describe("removerItemCarrinho", () => {
  it("deve remover o produto solicitado", () => {
    const itens = [
      { ...notebook, quantidade: 1 },
      { ...mouse, quantidade: 2 },
    ];

    const resultado = removerItemCarrinho(itens, 1);

    expect(resultado).toHaveLength(1);
    expect(resultado[0].id).toBe(2);
  });
});

describe("cálculos do carrinho", () => {
  const itens = [
    { ...notebook, quantidade: 2 },
    { ...mouse, quantidade: 3 },
  ];

  it("deve calcular a quantidade total de unidades", () => {
    expect(calcularQuantidadeTotal(itens)).toBe(5);
  });

  it("deve calcular o valor total da compra", () => {
    expect(calcularValorTotal(itens)).toBe(7360);
  });

  it("deve retornar zero para um carrinho vazio", () => {
    expect(calcularQuantidadeTotal([])).toBe(0);
    expect(calcularValorTotal([])).toBe(0);
  });
});
