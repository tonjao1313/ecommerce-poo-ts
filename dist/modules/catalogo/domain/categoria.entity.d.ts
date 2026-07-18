import { CriarCategoriaProps, ICategoria, RecuperarCategoriaProps } from "./categoria.types";
import { Entity } from "../../../shared/domain/entity";
declare class Categoria extends Entity<ICategoria> implements ICategoria {
    private _nome;
    get nome(): string;
    private set nome(value);
    private constructor();
    static criar(props: CriarCategoriaProps): Categoria;
    static recuperar(props: RecuperarCategoriaProps): Categoria;
}
export { Categoria };
//# sourceMappingURL=categoria.entity.d.ts.map