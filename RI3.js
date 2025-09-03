class Cliente {
    #cpf;
    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.endereco = endereco;
        this.telefones = new Set();
        this.#cpf = cpf;
    }

    getCpf() {
        return this.#cpf;
    }

    getUpperNome() {
        return this.nome.toUpperCase();
    }

    getLowerNome() {
        return this.nome.toLowerCase();
    }

    getUpperEndereco() {
        return this.endereco.getCompleto().toUpperCase();
    }

    getLowerEndereco() {
        return this.endereco.getCompleto().toLowerCase();
    }

    getUpperCpf() {
        return this.#cpf.toUpperCase();
    }

    getLowerCpf() {
        return this.#cpf.toLowerCase();
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }

    getUpperDdd() {
        return this.ddd.toUpperCase();
    }

    getLowerDdd() {
        return this.ddd.toLowerCase();
    }

    getUpperNumero() {
        return this.numero.toUpperCase();
    }

    getLowerNumero() {
        return this.numero.toLowerCase();
    }

    getTudo() {
        return `(${this.ddd}) ${this.numero}`;
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }

    getTudo() {
        return `${this.rua}, ${this.numero}, ${this.cidade} - ${this.estado}`;
    }

    getUpperEstado() {
        return this.estado.toUpperCase();
    }

    getLowerEstado() {
        return this.estado.toLowerCase();
    }

    getUpperCidade() {
        return this.cidade.toUpperCase();
    }

    getLowerCidade() {
        return this.cidade.toLowerCase();
    }

    getUpperRua() {
        return this.rua.toUpperCase();
    }

    getLowerRua() {
        return this.rua.toLowerCase();
    }
}

class Empresa {
    #cnpj;
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set();
        this.telefones = new Set();
    }

    getCnpj() {
        return this.#cnpj;
    }

    getUpperRazaoSocial() {
        return this.razaoSocial.toUpperCase();
    }

    getLowerRazaoSocial() {
        return this.razaoSocial.toLowerCase();
    }

    getUpperNomeFantasia() {
        return this.nomeFantasia.toUpperCase();
    }

    getLowerNomeFantasia() {
        return this.nomeFantasia.toLowerCase();
    }

    adicionarCliente(cliente) {
        this.clientes.add(cliente);
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    mostrarDetalhes() {
        console.log(`Razão Social: ${this.razaoSocial}`);
        console.log(`Nome fantasia: ${this.nomeFantasia}`);
        console.log('-------------------');
        this.clientes.forEach(cliente => {
            console.log(`\nNome: ${cliente.nome}`);
            console.log(`Estado: ${cliente.endereco.estado} Cidade: ${cliente.endereco.cidade} Rua: ${cliente.endereco.rua} Número: ${cliente.endereco.numero}`);
            cliente.telefones.forEach(tel => {
                console.log(`DDD: ${tel.ddd} Número: ${tel.numero}`);
            });
        });
    }
    
}

let endereço0 = new Endereco('SP','São José dos Campos','Rua Braba','599')
let endereço1 = new Endereco('SP','São José dos Campos','Rua Santinho','559')
let endereço2 = new Endereco('SP','São São Paulo','Rua do mal','581')
let endereço3 = new Endereco('SP','Taubate','Rua Graciosa','532')
let endereço4 = new Endereco('SP','Caçapava','Rua Pereba','590')
let endereço5 = new Endereco('SP','Santos','Rua Nonaka','575')


let telefoneEmpresa1 = new Telefone('11','121212121')
let telefoneEmpresa2 = new Telefone('11','131313131')

let telefone1 = new Telefone('12','111111111')
let telefone2 = new Telefone('11','222222222')
let telefone3 = new Telefone('12','333333333')
let telefone4 = new Telefone('11','444444444')
let telefone5 = new Telefone('12','555555555')
let telefone6 = new Telefone('11','666666666')
let telefone7 = new Telefone('12','777777777')
let telefone8 = new Telefone('11','888888888')
let telefone9 = new Telefone('12','999999999')
let telefone10 = new Telefone('11','101010101')


let Santos = new Cliente('Santos da Silva Leite', '55555555', endereço1);
Santos.adicionarTelefone(telefone1);
Santos.adicionarTelefone(telefone3);

let Nogueira = new Cliente('Nogueira da Silva Leite', '55555555', endereço2);
Nogueira.adicionarTelefone(telefone2);
Nogueira.adicionarTelefone(telefone6);

let Pereira = new Cliente('Pereira da Silva Leite', '55555555', endereço3);
Pereira.adicionarTelefone(telefone7);
Pereira.adicionarTelefone(telefone8);

let Leticia = new Cliente('Leticia da Silva Leite', '55555555', endereço4);
Leticia.adicionarTelefone(telefone3);
Leticia.adicionarTelefone(telefone5);

let Miguel = new Cliente('Miguel da Silva Leite', '55555555', endereço5);
Miguel.adicionarTelefone(telefone9);
Miguel.adicionarTelefone(telefone10);

let petrobras = new Empresa('Petróleo Brasileiro S.A', 'Petrobras', '12345678901234', endereço0);
petrobras.adicionarCliente(Santos);
petrobras.adicionarCliente(Nogueira);
petrobras.adicionarCliente(Pereira);
petrobras.adicionarCliente(Leticia);
petrobras.adicionarCliente(Miguel);

petrobras.adicionarTelefone(telefoneEmpresa1);
petrobras.adicionarTelefone(telefoneEmpresa2);

petrobras.mostrarDetalhes()