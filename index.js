import Descritor from "./utils/descrictorEmpresa.js"
import Empresa from "./módulos/empresa.js"
import Endereco from "./módulos/endereco.js"
import Funcionario from "./módulos/funcionario.js"
import Telefone from "./módulos/telefone.js"

let endereco = new Endereco(67, "MG 204", "SB", "Carpazinha")
let telefone = new Telefone("12", "997266967")
let funcionario = new Funcionario("Ivete Beicur", "0413", "123123123", endereco, telefone)

let funcionarios = [funcionario]
let telefones = [telefone]

let empresa = new Empresa("Ltda", "Suvaco Seco", "123-098-123-098", endereco, funcionarios)

let descritor = new Descritor
descritor.descrever(empresa)