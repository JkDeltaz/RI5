export default class Descritor {

    descrever(empresa) {

        let descricao = `Razão Social: ${empresa.razaoSocial}\n`
        descricao += `Nome fantasia: ${empresa.nomeFantasia}\n`
        descricao += `CNPJ: ${empresa.getCNPJ()}\n`
        descricao += `Endereço:\nRua: ${empresa.endereco.rua} Bairro: ${empresa.endereco.bairro} Cidade: ${empresa.endereco.cidade} Número: ${empresa.endereco.numero}\n`
        descricao += `\nFuncionários:`

        for (let funcionario of empresa.funcionarios) {
            descricao += `\nNome: ${funcionario.nome}`
            descricao += `\nMatrícula: ${funcionario.matricula}`
            descricao += `\nCPF: ${funcionario.getCPF()}`
            descricao += `\nRua: ${funcionario.endereco.rua} Bairro: ${funcionario.endereco.bairro} Cidade: ${funcionario.endereco.cidade} Número: ${funcionario.endereco.numero}`
        }
        
        console.log(descricao)

    }

}