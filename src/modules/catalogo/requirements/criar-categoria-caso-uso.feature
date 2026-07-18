Feature: Criar Categoria
    Como um <Administrador>
    Eu quero <Criar uma categoria>
    De modo que <Os produtos possam ser associados a uma ou mais categorias facilitando a organização e busca dos produtos>

Scenario: Categoria Válida (Padrão)
    Dado (Given) [Categoria válida]
    Quando (When) [Solicitar a Criação de uma Categoria]
    Então (Then) [A Categoria deve ser criada corretamente]

Scenario: Categoria Inválida - Nome da Categoria é nulo ou indefinido
    Dado [Uma categoria com nome nulo ou indefinido]
    Quando [Solicitar a Criação de uma Categoria]
    Então [Um erro informando que o nome da categoria é nulo ou indefinido deve ser apresentado]

Scenario: Categoria Inválida - Nome de Categoria não atende o tamanho mínimo (Exceção)
    Dado [Uma categoria que não atende o tamanho mínimo]
    Quando [Solicitar a Criação de uma Categoria]
    Então [Um erro informando que o nome da categoria não possui um tamanho mínimo válido deve ser apresentado]

Scenario: Categoria Inválida - Nome de Categoria não atende o tamanho máximo (Exceção)
    Dado [Uma categoria que não atende o tamanho máximo]
    Quando [Solicitar a Criação de uma Categoria]
    Então [Um erro informando que o nome da categoria não possui um tamanho máximo válido deve ser apresentado]