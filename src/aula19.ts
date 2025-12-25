//POO: MODIFICADORES DE ACESSO

// São 3 os modifcadores de acesso: public (pode ser acessado de qualquer lugar),
// então se for publico posso acessar fora da classe, posso mudar o ligado
// para true ou false sem usar o metodo ligar ou desligar 
// private (não pode mais ser acessado fora do objeto) e 
// protected (posso alterar pelas classes filhas desta classe)

class Computador{
    private id:number
    public nome:string ="Bruno compiuter"
    private ram:number=0
    private cpu: number=0
    private ligado: boolean 

    constructor(nome:string,ram:number,cpu:number){
        this.nome= nome
        this.ram=ram
        this.cpu=cpu
        this.ligado=false
        this.id=0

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

    upRam(qtde:number):void{
        if(qtde >= 0 && qtde <= 1000)
            this.ram = qtde
        else
            document.body.innerText = `"Quantidade ${qtde} não é permitido"`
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
comp1.nome = "Bruno rapengão"

comp1.desligar()
comp1.info()
comp1.upRam(100)

