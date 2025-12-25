// POO: HERANÇA

class Conta{
    numero:number
    titular:string

    constructor(numero:number,titular:string){
        this.numero = numero
        this.titular = titular

    }
}

class ContaPF extends Conta{

}

class ContaPJ extends Conta{

}

const conta1= new ContaPF(123456789, "Bruno")
const conta2= new ContaPJ(112233440, "Mary")



