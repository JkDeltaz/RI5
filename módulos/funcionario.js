export default class Funcionario {
    #cpf
    constructor (nome, matricula, cpf, endereco, telefone){
        this.nome = nome
        this.matricula = matricula
        this.#cpf = cpf
        this.endereco = endereco
        this.telefone = telefone
    }

    getCPF() {
        return this.#cpf
    }

}