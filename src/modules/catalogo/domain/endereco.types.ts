// Todos os atributos/propriedades que um endereço deve ter no sistema
interface IEndereco {
  id?: string;
  cep: string;
  rua: string;
  bairro: string;
  cidade: string;
  estado: string;
}

// Atributos necessários para criar um endereço.
// O ID não é informado porque será gerado automaticamente.
type CriarEnderecoProps = Omit<IEndereco, "id">;

// Atributos necessários para recuperar um endereço.
// Nesse caso, o ID passa a ser obrigatório.
type RecuperarEnderecoProps = Required<IEndereco>;

export {
  IEndereco,
  CriarEnderecoProps,
  RecuperarEnderecoProps,
};