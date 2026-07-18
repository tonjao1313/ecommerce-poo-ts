import { DomainException } from "../../../shared/domain/domain.exception";
export declare class CategoriaException extends DomainException {
    constructor(message?: string);
}
export declare class NomeCategoriaNuloOuIndefinido extends CategoriaException {
    constructor(message?: string);
}
export declare class NomeCategoriaTamanhoMinimoInvalido extends CategoriaException {
    constructor(message?: string);
}
export declare class NomeCategoriaTamanhoMaximoInvalido extends CategoriaException {
    constructor(message?: string);
}
//# sourceMappingURL=categoria.exception.d.ts.map