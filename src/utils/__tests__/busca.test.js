import { describe, expect, it } from "vitest";
import { filtrarProdutos } from "../busca";

const produtos = [
  { id: 1, nome: "Notebook" },
  { id: 2, nome: "Mouse sem fio" },
  { id: 3, nome: "Teclado mecânico" },
];

describe("filtrarProdutos", () => {
  it("deve retornar produtos que correspondem à busca", () => {
    const resultado = filtrarProdutos(produtos, "Mouse");

    expect(resultado).toHaveLength(1);
    expect(resultado[0].nome).toBe("Mouse sem fio");
  });

  it("deve ignorar diferenças entre maiúsculas e minúsculas", () => {
    const resultado = filtrarProdutos(produtos, "NOTEBOOK");

    expect(resultado).toHaveLength(1);
    expect(resultado[0].nome).toBe("Notebook");
  });

  it("deve retornar lista vazia quando não encontrar produtos", () => {
    const resultado = filtrarProdutos(produtos, "Celular");

    expect(resultado).toEqual([]);
  });

  it("deve retornar todos os produtos quando a busca estiver vazia", () => {
    const resultado = filtrarProdutos(produtos, "   ");

    expect(resultado).toEqual(produtos);
  });
});
