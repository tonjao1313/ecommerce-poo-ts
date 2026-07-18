import { describe, expect, test } from "vitest";

import { Endereco } from "./endereco.entity";
import { CriarEnderecoProps } from "./endereco.types";

import {
  BairroEnderecoNuloOuIndefinido,
  BairroEnderecoTamanhoMaximoInvalido,
  BairroEnderecoTamanhoMinimoInvalido,
  CEPEnderecoFormatoInvalido,
  CEPEnderecoNuloOuIndefinido,
  CidadeEnderecoNulaOuIndefinida,
  EstadoEnderecoNuloOuIndefinido,
  RuaEnderecoNulaOuIndefinida,
  RuaEnderecoTamanhoMaximoInvalido,
  RuaEnderecoTamanhoMinimoInvalido,
} from "./endereco.exception";

const enderecoValido: CriarEnderecoProps = {
  cep: "49000-000",
  rua: "Rua das Flores",
  bairro: "Centro",
  cidade: "Aracaju",
  estado: "SE",
};

describe("Entidade de Domínio: Criar Endereço", () => {
  test("Deve criar um endereço válido", () => {
    const endereco = Endereco.criar(enderecoValido);

    expect(endereco).toBeInstanceOf(Endereco);
    expect(endereco.id).toBeDefined();
    expect(endereco.cep).toBe("49000-000");
    expect(endereco.rua).toBe("Rua das Flores");
    expect(endereco.bairro).toBe("Centro");
    expect(endereco.cidade).toBe("Aracaju");
    expect(endereco.estado).toBe("SE");
  });

  test("Não deve criar endereço com CEP nulo ou indefinido", () => {
    const enderecoComCEPNulo: CriarEnderecoProps = {
      ...enderecoValido,
      cep: null as unknown as string,
    };

    const enderecoComCEPIndefinido: CriarEnderecoProps = {
      ...enderecoValido,
      cep: undefined as unknown as string,
    };

    expect(() => Endereco.criar(enderecoComCEPNulo))
      .toThrowError(CEPEnderecoNuloOuIndefinido);

    expect(() => Endereco.criar(enderecoComCEPIndefinido))
      .toThrowError(CEPEnderecoNuloOuIndefinido);
  });

  test("Não deve criar endereço com CEP em formato incorreto", () => {
    const enderecoComCEPInvalido: CriarEnderecoProps = {
      ...enderecoValido,
      cep: "49000000",
    };

    expect(() => Endereco.criar(enderecoComCEPInvalido))
      .toThrowError(CEPEnderecoFormatoInvalido);
  });

  test("Não deve criar endereço com rua nula ou indefinida", () => {
    const enderecoComRuaNula: CriarEnderecoProps = {
      ...enderecoValido,
      rua: null as unknown as string,
    };

    const enderecoComRuaIndefinida: CriarEnderecoProps = {
      ...enderecoValido,
      rua: undefined as unknown as string,
    };

    expect(() => Endereco.criar(enderecoComRuaNula))
      .toThrowError(RuaEnderecoNulaOuIndefinida);

    expect(() => Endereco.criar(enderecoComRuaIndefinida))
      .toThrowError(RuaEnderecoNulaOuIndefinida);
  });

  test("Não deve criar endereço com rua abaixo do tamanho mínimo", () => {
    const enderecoComRuaCurta: CriarEnderecoProps = {
      ...enderecoValido,
      rua: "Rua",
    };

    expect(() => Endereco.criar(enderecoComRuaCurta))
      .toThrowError(RuaEnderecoTamanhoMinimoInvalido);
  });

  test("Não deve criar endereço com rua acima do tamanho máximo", () => {
    const enderecoComRuaLonga: CriarEnderecoProps = {
      ...enderecoValido,
      rua: "R".repeat(151),
    };

    expect(() => Endereco.criar(enderecoComRuaLonga))
      .toThrowError(RuaEnderecoTamanhoMaximoInvalido);
  });

  test("Não deve criar endereço com bairro nulo ou indefinido", () => {
    const enderecoComBairroNulo: CriarEnderecoProps = {
      ...enderecoValido,
      bairro: null as unknown as string,
    };

    const enderecoComBairroIndefinido: CriarEnderecoProps = {
      ...enderecoValido,
      bairro: undefined as unknown as string,
    };

    expect(() => Endereco.criar(enderecoComBairroNulo))
      .toThrowError(BairroEnderecoNuloOuIndefinido);

    expect(() => Endereco.criar(enderecoComBairroIndefinido))
      .toThrowError(BairroEnderecoNuloOuIndefinido);
  });

  test("Não deve criar endereço com bairro abaixo do tamanho mínimo", () => {
    const enderecoComBairroCurto: CriarEnderecoProps = {
      ...enderecoValido,
      bairro: "Sul",
    };

    expect(() => Endereco.criar(enderecoComBairroCurto))
      .toThrowError(BairroEnderecoTamanhoMinimoInvalido);
  });

  test("Não deve criar endereço com bairro acima do tamanho máximo", () => {
    const enderecoComBairroLongo: CriarEnderecoProps = {
      ...enderecoValido,
      bairro: "B".repeat(51),
    };

    expect(() => Endereco.criar(enderecoComBairroLongo))
      .toThrowError(BairroEnderecoTamanhoMaximoInvalido);
  });

  test("Não deve criar endereço com cidade nula ou indefinida", () => {
    const enderecoComCidadeNula: CriarEnderecoProps = {
      ...enderecoValido,
      cidade: null as unknown as string,
    };

    const enderecoComCidadeIndefinida: CriarEnderecoProps = {
      ...enderecoValido,
      cidade: undefined as unknown as string,
    };

    expect(() => Endereco.criar(enderecoComCidadeNula))
      .toThrowError(CidadeEnderecoNulaOuIndefinida);

    expect(() => Endereco.criar(enderecoComCidadeIndefinida))
      .toThrowError(CidadeEnderecoNulaOuIndefinida);
  });

  test("Não deve criar endereço com estado nulo ou indefinido", () => {
    const enderecoComEstadoNulo: CriarEnderecoProps = {
      ...enderecoValido,
      estado: null as unknown as string,
    };

    const enderecoComEstadoIndefinido: CriarEnderecoProps = {
      ...enderecoValido,
      estado: undefined as unknown as string,
    };

    expect(() => Endereco.criar(enderecoComEstadoNulo))
      .toThrowError(EstadoEnderecoNuloOuIndefinido);

    expect(() => Endereco.criar(enderecoComEstadoIndefinido))
      .toThrowError(EstadoEnderecoNuloOuIndefinido);
  });
});