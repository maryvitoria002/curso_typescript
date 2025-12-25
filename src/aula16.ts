// COMEÇO DE POO: CLASSES

// class Classe{
//     public s:number = 18

//     name() {
//         document.body.innerText = "Bem-vindo"
//     }
// }

// let objeto = new Classe

// document.body.innerText = objeto.s.toString()

// objeto.name()

class Computador{
    nome:string ="Bruno compiuter"
    ram:number=0
    cpu: number=0
    ligado: boolean = false
}

const comp1= new Computador
const comp2= new Computador
const comp3= new Computador

comp1.nome="Bruno rapengas"
comp2.nome="Bruno coxoxo"
comp3.nome="Bruno xuxuzi"


document.body.innerText = comp1.nome
document.body.innerText = comp2.nome
document.body.innerText = comp3.nome

