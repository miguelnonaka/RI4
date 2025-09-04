import { Cliente, Endereco, Empresa, Telefone } from './classes.js';

const enderecoEmpresa = new Endereco("SP", "São José dos Campos", "Av Andrômeda", 1000);
const empresa = new Empresa("ABC LTDA", "Mercado Online", "12.345.678/0001-99", enderecoEmpresa);

const telefonesEmpresa = [
  new Telefone("12", "999999999"),
  new Telefone("12", "988888888")
];

telefonesEmpresa.forEach(tel => empresa.telefones.add(tel));

const dadosClientes = [
  { nome: "João", cpf: "123.456.789-00", estado: "SP", cidade: "São José dos Campos", rua: "Av Andrômeda", numero: 987, ddds: ["99", "99"], numeros: ["99999999", "99999999"] },
  { nome: "Gabriel", cpf: "987.654.321-00", estado: "SP", cidade: "São José dos Campos", rua: "Av Andrômeda", numero: 412, ddds: ["88", "88"], numeros: ["88888888", "88888888"] },
  { nome: "Barbara", cpf: "111.222.333-44", estado: "SP", cidade: "São José dos Campos", rua: "Av São João", numero: 789, ddds: ["77", "77"], numeros: ["77777777", "77777777"] },
  { nome: "Márcia", cpf: "555.666.777-88", estado: "SP", cidade: "São José dos Campos", rua: "Av Andrômeda", numero: 452, ddds: ["66", "66"], numeros: ["66666666", "66666666"] },
  { nome: "Lucas", cpf: "999.888.777-66", estado: "SP", cidade: "São José dos Campos", rua: "Rua das Flores", numero: 123, ddds: ["55", "55"], numeros: ["55555555", "55555555"] }
];

dadosClientes.forEach(d => {
  const endereco = new Endereco(d.estado, d.cidade, d.rua, d.numero);
  const cliente = new Cliente(d.nome, d.cpf, endereco);

  d.ddds.forEach((ddd, i) => {
    cliente.telefones.add(new Telefone(ddd, d.numeros[i]));
  });

  empresa.clientes.add(cliente);
});

console.log(empresa.mostrarDetalhes());
