"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const categoria_entity_1 = require("./categoria.entity");
const categoria_exception_1 = require("./categoria.exception");
//Suite de Testes de Unidade - Entidade de Domínio
//Usando a descrição, você pode definir como um conjunto de testes ou benchmarks relacionados
(0, vitest_1.describe)('Entidade de Domínio Categoria', () => {
    //Teste define um conjunto de expectativas relacionadas//
    (0, vitest_1.test)('Deve criar uma categoria válida', async () => {
        // Dado (Given)
        const categoriaValida = {
            nome: 'cama'
        };
        // Quando (When) e Então (Then)
        (0, vitest_1.expect)(categoria_entity_1.Categoria.criar(categoriaValida))
            .to.be.instanceof(categoria_entity_1.Categoria);
    });
    (0, vitest_1.test)('Não Deve Criar Categoria Com Nome Inválido (Tamanho Mínimo)', async () => {
        // Dado (Given)
        const categoriaInvalida = {
            nome: 'ca'
        };
        // Quando (When) e Então (Then)
        (0, vitest_1.expect)(() => categoria_entity_1.Categoria.criar(categoriaInvalida))
            .toThrowError(categoria_exception_1.NomeCategoriaTamanhoMinimoInvalido);
    });
});
//# sourceMappingURL=categoria.spec.js.map