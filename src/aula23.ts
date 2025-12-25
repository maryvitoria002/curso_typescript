// POO: HERANÇA 4

//public: acessado de qualquer lugar
//Private: acessado somente na própria classe
//Protected: acessado somente na própria classe ou nas classes filhas dela
class Conta{
    numero:number
    protected titular:string
    private saldoconta:number

    constructor(titular:string){
        this.numero = this.gerarNumeroConta()
        this.titular = titular
        this.saldoconta=0
    }

    private gerarNumeroConta():number{
        return Math.floor(Math.random()*100000)+1
    }
    info(){
        document.body.innerText = `Titular: ${this.titular}`
        document.body.innerText = `Número: ${this.numero}`

    }

    public saldo():number{
        return this.saldoconta
    }

    protected deposito(valor:number){
        this.saldoconta+=valor
    }

    protected saque(valor:number){
        if (valor >= this.saldoconta)
            this.saldoconta-=valor
        else
            document.body.innerText = `Saldo insuficiente`
    }
}

class ContaPF extends Conta{
    cpf:number
    constructor(cpf:number,titular:string){
        super(titular)
        this.cpf=cpf
    }

    info(){
        document.body.innerText = `Tipo...:PF`
        super.info()
        document.body.innerText = `CPF....: ${this.cpf}`
    }

    public deposito(valor:number){
        if(valor > 1000)
            document.body.innerText = `Tá colocando dinheiro demais`
        else{
            super.deposito(valor)
        }
    }
}

class ContaPJ extends Conta{
    cnpj:number
    constructor(cnpj:number,titular:string){
        super(titular)
        this.cnpj=cnpj
    }

    info(){
        document.body.innerText = `Tipo...:PJ`
        super.info()
        document.body.innerText = `CNPJ....: ${this.cnpj}`
    }

    public deposito(valor:number){
        if(valor > 10000)
            document.body.innerText = `Tá colocando dinheiro demais`
        else{
            super.deposito(valor)
        }
    }
}

const conta1= new ContaPF(111, "Bruno")
const conta2= new ContaPJ(222333, "Mary")

// document.body.innerText = conta2.titular


// conta1.info()
conta1.deposito(1000)
conta1.deposito(1000)
document.body.innerText = conta1.saldo().toString()

