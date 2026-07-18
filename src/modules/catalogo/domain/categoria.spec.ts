import {describe, expect, test } from 'vitest'
import { CriarCategoriaProps, RecuperarCategoriaProps } from './categoria.types';
import { Categoria } from './categoria.entity';
import { NomeCategoriaTamanhoMaximoInvalido, NomeCategoriaTamanhoMinimoInvalido } from './categoria.exception';
import { IDEntityUUIDInvalid } from '../../../shared/domain/domain.exception';

//Suite de Testes de Unidade - Entidade de Domínio
//Usando a descrição, você pode definir como um conjunto de testes ou benchmarks relacionados

describe('Entidade de Domínio: Criar Categoria', () =>{
        //Teste define um conjunto de expectativas relacionadas//
    test('Deve criar uma categoria válida', async () => {
        // Dado (Given)
        const categoriaValida: CriarCategoriaProps = {
            nome: 'cama'
        };
        // Quando (When) e Então (Then)
        expect(Categoria.criar (categoriaValida))
        .to.be.instanceof(Categoria);


    });

    test('Não Deve Criar Categoria Com Nome Inválido (Tamanho Mínimo)', async () => {
         // Dado (Given)
        const categoriaInvalida: CriarCategoriaProps = {
            nome: 'ca'
        };
        // Quando (When) e Então (Then)
        expect(() => Categoria.criar(categoriaInvalida))
            .toThrowError(NomeCategoriaTamanhoMinimoInvalido)
    })
}); 

describe('Entidade de Domínio: Recuperar Categoria', () =>{

    test('Deve recuperar uma categoria válida' , async () =>{
        // Dado (Given)
        const categoriaValida: RecuperarCategoriaProps = {
            id: '7f9e5457-63e1-4877-adc8-892b2adbff88',
            nome: 'Testei'
        }
        // Quando (When) e Então (When)
        expect(Categoria.recuperar(categoriaValida))
        .to.be.instanceof(Categoria);
    });

    test('Não Deve Recuperar Categoria Com ID Inválido (UUID Inválido)', async () => {

        //Dado (Given)
        //Nome menor que três caracteres
        const categoriaIdInvalido: RecuperarCategoriaProps = {
            id: '1234',
            nome: 'Testei'
        };
        //Quando (When) e Então (Then)
        expect(() => Categoria.recuperar(categoriaIdInvalido))
            .toThrowError(IDEntityUUIDInvalid);
    });

    test('Não Deve Recuperar Categoria com Nome Inválido (Tamanho Mínimo) ', async () => {
        //Dado (Given)
        //Nome menor que 3 caracteres
        const categoriaNomeInvalido: RecuperarCategoriaProps = {
            id: '7f9e5457-63e1-4877-adc8-892b2adbff88',
            nome: 'Te'
        };
        //Quando (When) e Então (Then)
        expect(() => Categoria.recuperar(categoriaNomeInvalido))
        .toThrowError(NomeCategoriaTamanhoMinimoInvalido)
    })

    test('Não Deve Recuperar Categoria com Nome Inválido (Tamanho Máximo) ', async () => {
        //Dado (Given)
        //Nome maior que 50 caracteres
        const categoriaNomeInvalido: RecuperarCategoriaProps = {
            id: '7f9e5457-63e1-4877-adc8-892b2adbff88',
            nome: 'TEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEESSSSSSSSSSSSSSTAAAAAAAAAAAANNNNNNNNNNNDOOOOOOOOO'
        };
        //Quando (When) e Então (Then)
        expect(() => Categoria.recuperar(categoriaNomeInvalido))
        .toThrowError(NomeCategoriaTamanhoMaximoInvalido)
    })
});