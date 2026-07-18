import {
  CriarEnderecoProps,
  IEndereco,
  RecuperarEnderecoProps,
} from "./endereco.types";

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

import { Entity } from "../../../shared/domain/entity";
import { EnderecoMap } from "../mappers/endereco.map";

class Endereco extends Entity <IEndereco>{
  // Atributos

  private _cep: string = " ";
  private _rua: string = " ";
  private _bairro: string = " ";
  private _cidade: string = " ";
  private _estado: string = " ";

  // CEP

  public get cep(): string {
    return this._cep;
  }

  private set cep(value: string) {
    if (value === null || value === undefined) {
      throw new CEPEnderecoNuloOuIndefinido();
    }

    const formatoCEP: RegExp = /^\d{5}-\d{3}$/;

    if (!formatoCEP.test(value)) {
      throw new CEPEnderecoFormatoInvalido();
    }

    this._cep = value;
  }

  // Rua

  public get rua(): string {
    return this._rua;
  }

  private set rua(value: string) {
    if (value === null || value === undefined) {
      throw new RuaEnderecoNulaOuIndefinida();
    }

    if (value.trim().length < 5) {
      throw new RuaEnderecoTamanhoMinimoInvalido();
    }

    if (value.trim().length > 150) {
      throw new RuaEnderecoTamanhoMaximoInvalido();
    }

    this._rua = value;
  }

  // Bairro

  public get bairro(): string {
    return this._bairro;
  }

  private set bairro(value: string) {
    if (value === null || value === undefined) {
      throw new BairroEnderecoNuloOuIndefinido();
    }

    if (value.trim().length < 5) {
      throw new BairroEnderecoTamanhoMinimoInvalido();
    }

    if (value.trim().length > 50) {
      throw new BairroEnderecoTamanhoMaximoInvalido();
    }

    this._bairro = value;
  }

  // Cidade

  public get cidade(): string {
    return this._cidade;
  }

  private set cidade(value: string) {
    if (value === null || value === undefined) {
      throw new CidadeEnderecoNulaOuIndefinida();
    }

    this._cidade = value;
  }

  // Estado

  public get estado(): string {
    return this._estado;
  }

  private set estado(value: string) {
    if (value === null || value === undefined) {
      throw new EstadoEnderecoNuloOuIndefinido();
    }

    this._estado = value;
  }

  // Construtor

  private constructor(endereco: IEndereco) {
    super(endereco.id);

    this.cep = endereco.cep;
    this.rua = endereco.rua;
    this.bairro = endereco.bairro;
    this.cidade = endereco.cidade;
    this.estado = endereco.estado;
  }

  // Cria um endereço novo e gera o ID automaticamente

  public static criar(props: CriarEnderecoProps): Endereco {
    return new Endereco(props);
  }

  // Recupera um endereço que já possui ID

  public static recuperar(props: RecuperarEnderecoProps): Endereco {
    return new Endereco(props);
  }

  // Converte a entidade em objeto simples

  public toDTO(): IEndereco {
    return EnderecoMap.toDTO(this);
  }
}

export { Endereco };