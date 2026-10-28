import { z } from "zod";

function limparNumeroCartao(numero) {
  return numero.replace(/\s|-/g, "");
}

function cartaoComDigitosIguais(numero) {
  return /^(\d)\1{15}$/.test(numero);
}

const pagamentoSchema = z.object({
  titular: z
    .string()
    .trim()
    .min(1, "O titular é obrigatório."),

  cartao: z
    .string()
    .min(1, "O número do cartão é obrigatório.")
    .refine(
      (valor) => /^\d{16}$/.test(limparNumeroCartao(valor)),
      "O cartão deve possuir 16 dígitos."
    ),

  validade: z
    .string()
    .regex(
      /^(0[1-9]|1[0-2])\/\d{2}$/,
      "Informe a validade no formato MM/AA."
    ),

  cvv: z
    .string()
    .regex(/^\d{3}$/, "O CVV deve possuir 3 dígitos."),
});

export {
  pagamentoSchema,
  limparNumeroCartao,
  cartaoComDigitosIguais,
};