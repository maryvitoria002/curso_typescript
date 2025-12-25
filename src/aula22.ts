// POO: HERANÇA 3

//No private só a classe pai pode acessar, o protected pode ser pelo pai ou filho
// Mas nenhuma das duas podem ser acessadas fora das classes

class Conta{
    numero:number
    protected titular:string

    constructor(titular:string){
        this.numero = this.gerarNumeroConta()
        this.titular = titular
    }

    private gerarNumeroConta():number{
        return Math.floor(Math.random()*100000)+1
    }
    info(){
        document.body.innerText = `Titular: ${this.titular}`
        document.body.innerText = `Número: ${this.numero}`

    }
}

class ContaPF extends Conta{
    cpf:number
    constructor(cpf:number,titular:string){
        super(titular)
        this.cpf=cpf
        document.body.innerText = `Conta PF Criada: ${titular}`
    }
}

class ContaPJ extends Conta{
    cnpj:number
    constructor(cnpj:number,titular:string){
        super(titular)
        this.cnpj=cnpj
        document.body.innerText = `Conta PJ Criada: ${titular}`

    }
}

const conta1= new ContaPF(111, "Bruno")
const conta2= new ContaPJ(222333, "Mary")

document.body.innerText = conta2.titular

conta1.info()

