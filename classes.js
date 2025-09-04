export class Cliente{
    #cpf
    constructor(nome, cpf, endereco){
        this.nome = nome
        this.#cpf = cpf
        this.endereco = endereco
        this.telefones = new Set()
    }
    get cpfCliente(){
        return this.#cpf
    }
 
    set cpfCliente(novocpf){
        return this.#cpf = novocpf
    }
 
    get nomeCliente() {
        return this.nome;
    }
 
    set nomeCliente(novoNome) {
        this.nome = novoNome;
    }
 
    get nomeUpper() {
        return this.nome.toUpperCase();
    }
 
    get nomeLower() {
        return this.nome.toLowerCase();
    }
 
    get enderecoCliente() {
        return this.endereco;
    }
 
    set enderecoCliente(novoendereco) {
        this.endereco = novoendereco;
    }
 
    get enderecoUpper() {
        return this.endereco.toUpperCase();
    }
 
    get enderecoLower() {
        return this.endereco.toLowerCase();
    }
   
    get telefonesCliente() {
        return this.telefones;
    }
 
    set telefonesCliente(novotelefones) {
        this.telefones = novotelefones;
    }
}
 
 
export class Endereco{
    constructor(estado, cidade, rua, numero){
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
        }
   
    get estadoEndereco() {
        return this.estado;
    }
 
    set estadoEndereco(novoestado) {
        this.estado = novoestado;
    }
 
    get estadoUpper() {
        return this.estado.toUpperCase();
    }
 
    get estadoLower() {
        return this.estado.toLowerCase();
    }
 
    get cidadeEndereco() {
        return this.cidade;
    }
 
    set cidadeEndereco(novacidade) {
        this.cidade = novacidade;
    }
 
    get ruaEndereco() {
        return this.rua;
    }
 
    set ruaEndereco(novarua) {
        this.rua = novarua;
    }
 
    get numeroEndereco() {
        return this.numero;
    }
 
    set numeroEndereco(novonumero) {
        this.numero = novonumero;
    }
}
 
 
 
export class Empresa{
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco){
        this.endereco
        this.razaoSocial = razaoSocial
        this.nomeFantasia = nomeFantasia
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
        this.mostrarDetalhes = () =>{
            console.log(`Razão Social: ${this.razaoSocial}`);
            console.log(`Nome fantasia: ${this.nomeFantasia}`);
            console.log('---------------------------------');
     
            this.clientes.forEach(cliente => {
              console.log(`Nome: ${cliente.nome}`);
              console.log(`Estado: ${cliente.endereco.estado} cidade: ${cliente.endereco.cidade} rua: ${cliente.endereco.rua} numero: ${cliente.endereco.numero}`);
     
              cliente.telefones.forEach(telefone => {
                console.log(`ddd: ${telefone.ddd} numero: ${telefone.numero}`);
              });
            });
          }
    }
    get cnpj() {
        return this.#cnpj;
    }
 
    set cnpj(novoCnpj) {
        this.#cnpj = novoCnpj;
    }
 
    get razao() {
        return this.razaoSocial;
    }
 
    set razao(novarazao) {
        this.razaoSocial = novarazao;
    }
 
    get getnomeFantasia() {
        return this.nomeFantasia;
    }
 
    set setnomeFantasia(novonomeFantasia) {
        this.nomeFantasia = novonomeFantasia;
    }
 
    get enderecoEmpresa() {
        return this.endereco;
    }
 
    set enderecoEmpresa(novoendereco) {
        this.endereco = novoendereco;
    }
 
    get clientesEmpresa() {
        return this.clientes;
    }
 
    set clientesEmpresa(novoClientes) {
        this.clientes = novoClientes;
    }
 
    get telefonesEmpresa() {
        return this.telefones;
    }
 
    set telefonesEmpresa(novoTelefones) {
        this.telefones = novoTelefones;
    }
 
}
 
export class Telefone{
    constructor(ddd, numero){
        this.ddd = ddd
        this.numero = numero
    }
    get dddT() {
        return this.ddd;
    }
 
    set dddT(novoddd) {
        this.ddd = novoddd;
    }
 
    get numeroT() {
        return this.numero;
    }
 
    set numeroT(novonumero) {
        this.numero = novonumero;
    }
}