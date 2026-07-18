import { DomainException } from "../../../shared/domain/domain.exception";

export class EnderecoException extends DomainException {
  constructor(
    message: string = "Exceção de Domínio Genérica da Entidade Endereço",
  ) {
    super(message);

    this.name = "EnderecoException";
    this.message = message;
  }
}

// Exceções do CEP

export class CEPEnderecoNuloOuIndefinido extends EnderecoException {
  constructor(
    message: string = "O CEP do endereço é nulo ou indefinido",
  ) {
    super(message);

    this.name = "CEPEnderecoNuloOuIndefinido";
    this.message = message;
  }
}

export class CEPEnderecoFormatoInvalido extends EnderecoException {
  constructor(
    message: string = "O CEP do endereço está no formato incorreto",
  ) {
    super(message);

    this.name = "CEPEnderecoFormatoInvalido";
    this.message = message;
  }
}

// Exceções da rua

export class RuaEnderecoNulaOuIndefinida extends EnderecoException {
  constructor(
    message: string = "A Rua do endereço é nula ou indefinida",
  ) {
    super(message);

    this.name = "RuaEnderecoNulaOuIndefinida";
    this.message = message;
  }
}

export class RuaEnderecoTamanhoMinimoInvalido extends EnderecoException {
  constructor(
    message: string =
      "A rua do endereço não possui um tamanho mínimo válido",
  ) {
    super(message);

    this.name = "RuaEnderecoTamanhoMinimoInvalido";
    this.message = message;
  }
}

export class RuaEnderecoTamanhoMaximoInvalido extends EnderecoException {
  constructor(
    message: string =
      "A rua do endereço não possui um tamanho máximo válido",
  ) {
    super(message);

    this.name = "RuaEnderecoTamanhoMaximoInvalido";
    this.message = message;
  }
}

// Exceções do bairro

export class BairroEnderecoNuloOuIndefinido extends EnderecoException {
  constructor(
    message: string = "O Bairro do endereço é nulo ou indefinido",
  ) {
    super(message);

    this.name = "BairroEnderecoNuloOuIndefinido";
    this.message = message;
  }
}

export class BairroEnderecoTamanhoMinimoInvalido extends EnderecoException {
  constructor(
    message: string =
      "O bairro do endereço não possui um tamanho mínimo válido",
  ) {
    super(message);

    this.name = "BairroEnderecoTamanhoMinimoInvalido";
    this.message = message;
  }
}

export class BairroEnderecoTamanhoMaximoInvalido extends EnderecoException {
  constructor(
    message: string =
      "O bairro do endereço não possui um tamanho máximo válido",
  ) {
    super(message);

    this.name = "BairroEnderecoTamanhoMaximoInvalido";
    this.message = message;
  }
}

// Exceções da cidade e do estado

export class CidadeEnderecoNulaOuIndefinida extends EnderecoException {
  constructor(
    message: string = "A cidade do endereço é nula ou indefinida",
  ) {
    super(message);

    this.name = "CidadeEnderecoNulaOuIndefinida";
    this.message = message;
  }
}

export class EstadoEnderecoNuloOuIndefinido extends EnderecoException {
  constructor(
    message: string = "O estado do endereço é nulo ou indefinido",
  ) {
    super(message);

    this.name = "EstadoEnderecoNuloOuIndefinido";
    this.message = message;
  }
}