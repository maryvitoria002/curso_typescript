// POO: Herança 5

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
        console.log( `Titular: ${this.titular}`)
        console.log( `Número: ${this.numero}`)

    }

    public saldo():number{
        return this.saldoconta
    }

    protected deposito(valor:number){
        if(valor<0){
            console.log( `valor inválido`)
            return
        }
        this.saldoconta+=valor
    }

    protected saque(valor:number){
        if(valor<0){
            console.log( `valor inválido`)
            return
        }
        if (valor <= this.saldoconta)
            this.saldoconta-=valor
        else
            console.log( `Saldo insuficiente`)
    }
}

class ContaPF extends Conta{
    cpf:number
    constructor(cpf:number,titular:string){
        super(titular)
        this.cpf=cpf
    }

    info(){
        console.log( `Tipo...:PF`)
        super.info()
        console.log( `CPF....: ${this.cpf}`)
    }

    public deposito(valor:number){
        if(valor > 1000)
            console.log( `Tá colocando dinheiro demais`)
        else{
            super.deposito(valor)
        }
    }

    public saque(valor:number){
        if (valor <= 1000)
            super.saque(valor)
        else
            console.log( `Tá sacando mt, pode nao`)
    }
}

class ContaPJ extends Conta{
    cnpj:number
    constructor(cnpj:number,titular:string){
        super(titular)
        this.cnpj=cnpj
    }

    info(){
        console.log( `Tipo...:PJ`)
        super.info()
        console.log( `CNPJ....: ${this.cnpj}`)
    }

    public deposito(valor:number){
        if(valor > 10000)
            console.log( `Tá colocando dinheiro demais`)
        else{
            super.deposito(valor)
        }
    }

    public saque(valor:number){
        if (valor < 10000)
            super.saque(valor)
        else
            console.log( `Tá sacando mt, pode nao`)
    }
}

const conta1= new ContaPF(111, "Bruno")
const conta2= new ContaPJ(222333, "Mary")

// console.log( conta2.titular


// conta1.info()
conta1.deposito(100)
conta1.deposito(100)
conta1.saque(800)
console.log( conta1.saldo().toString())

conta2.deposito(2000)
conta2.deposito(2000)
console.log( conta2.saldo().toString())

