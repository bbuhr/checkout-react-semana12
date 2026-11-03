import { describe, expect, it } from "vitest";

import {
  pagamentoSchema,
  limparNumeroCartao,
  cartaoComDigitosIguais,
} from "../pagamento";

describe("limparNumeroCartao", () => {
  it("deve remover espaços e hífens do cartão", () => {
    expect(limparNumeroCartao("4111 1111-1111 1111")).toBe("4111111111111111");
  });
});

describe("cartaoComDigitosIguais", () => {
  it("deve identificar cartões com todos os dígitos iguais", () => {
    expect(cartaoComDigitosIguais("1111111111111111")).toBe(true);
  });

  it("não deve identificar um cartão com dígitos diferentes", () => {
    expect(cartaoComDigitosIguais("4111111111111111")).toBe(false);
  });

  it("deve rejeitar números com quantidade diferente de 16 dígitos", () => {
    expect(cartaoComDigitosIguais("111111111111111")).toBe(false);
  });
});

describe("pagamentoSchema", () => {
  const dadosValidos = {
    titular: "Bruno",
    cartao: "4111 1111 1111 1111",
    validade: "12/30",
    cvv: "123",
  };

  it("deve aceitar dados de pagamento válidos", () => {
    expect(pagamentoSchema.safeParse(dadosValidos).success).toBe(true);
  });

  it("deve rejeitar titular vazio", () => {
    const resultado = pagamentoSchema.safeParse({
      ...dadosValidos,
      titular: " ",
    });

    expect(resultado.success).toBe(false);
  });

  it("deve rejeitar cartão com quantidade incorreta de dígitos", () => {
    const resultado = pagamentoSchema.safeParse({
      ...dadosValidos,
      cartao: "411111",
    });

    expect(resultado.success).toBe(false);
  });

  it("deve rejeitar validade com mês inválido", () => {
    const resultado = pagamentoSchema.safeParse({
      ...dadosValidos,
      validade: "13/30",
    });

    expect(resultado.success).toBe(false);
  });

  it("deve rejeitar CVV com quantidade incorreta de dígitos", () => {
    const resultado = pagamentoSchema.safeParse({
      ...dadosValidos,
      cvv: "12",
    });

    expect(resultado.success).toBe(false);
  });
});
