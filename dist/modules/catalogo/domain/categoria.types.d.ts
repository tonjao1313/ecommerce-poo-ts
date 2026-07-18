interface ICategoria {
    id?: string;
    nome: string;
}
type CriarCategoriaProps = Omit<ICategoria, "id">;
type RecuperarCategoriaProps = Required<ICategoria>;
export { ICategoria, CriarCategoriaProps, RecuperarCategoriaProps };
//# sourceMappingURL=categoria.types.d.ts.map