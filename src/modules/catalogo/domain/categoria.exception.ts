import { DomainException } from "../../../shared/domain/domain.exception";

export class CategoriaException extends DomainException{
    constructor(message: string = 'Exceção de Domínio Genérica da Entidade Categoria'){
        super(message);
        this.name = 'CategoriaException';
        this.message = message;
    }
}

export class NomeCategoriaNuloOuIndefinido extends CategoriaException{
    constructor(message: string = 'O Nome da Categoria é Nulo ou Indefinido'){
        super(message);
        this.name = 'NomeCategoriaNuloOuIndefinido';
        this.message = message;
    }
}

export class NomeCategoriaTamanhoMinimoInvalido extends CategoriaException{
    constructor(message: string = 'Nome da categoria não possui um tamanho mínimo válido'){
        super(message);
        this.name = 'NomeCategoriaTamanhoMinimoInvalido';
        this.message = message;
    }
}

export class NomeCategoriaTamanhoMaximoInvalido extends CategoriaException{
    constructor (message: string = 'Nome da categoria não possui um tamanho máximo válido'){
        super (message);
        this.name = 'NomeCategoriaTamanhoMaximoInvalido';
        this.message = message;
    }
}