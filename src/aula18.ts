//  MÉTODOS DE CLASSES


class Computador{
    nome:string ="Bruno compiuter"
    ram:number=0
    cpu: number=0
    ligado: boolean 

    constructor(nome:string,ram:number,cpu:number){
        this.nome= nome
        this.ram=ram
        this.cpu=cpu
        this.ligado=false

        document.body.innerText = "Novo computador criado"
    }

    info():void{
        document.body.innerText = (`Nome:${this.nome}`)
        document.body.innerText = (`Ram:${this.ram}`)
        document.body.innerText = (`CPU:${this.cpu}`)
        document.body.innerText = (`Ligado:${this.ligado?"Sim":"Não"}`)

    }

    ligar():void{
        this.ligado = true
    }

    desligar():void{
        this.ligado = false
    }
}

//INSTANCIAR UMA CLASSE (É CRIAR O OBJETO DA CLASSE, PRA OPERÁ-LA)
const comp1= new Computador("Bruno rapengas",64,10)
const comp2= new Computador("Bruno coxoxo",32,5)
const comp3= new Computador("Bruno xuxuzi",128,10)

comp1.nome="Bruno rapengas"
comp2.nome="Bruno coxoxo"
comp3.nome="Bruno xuxuzi"


document.body.innerText = comp1.nome 
document.body.innerText = comp2.nome 
document.body.innerText = comp3.nome

comp1.ligado = true
comp1.desligar()
comp1.info()


