// ARROW FUNCTION

// Toda variavel e função é jogada pra cima,
//  ent posso chamar ela antes de criar ela
// Mas isso nao é possivel com funções anonimas, 
// como é o caso da arrow function, ent vc so pode chamar dps de criar

// teste()
// teste()
// teste()

// function teste():void{
//     document.body.innerText = ("Teste")
// }

// teste2()


// const teste2=():void=>{
//     document.body.innerText = ("Teste")
// }


const testi=(txt:string):void=>{
    document.body.innerText = (txt)
}

const fsoma2=(n1:number, n2:number):number=>{
    return n1 + n2
}

testi("Bruno lindo")
testi("Breno pequeno")
testi("Mary Vilhosa")
document.body.innerText = (fsoma2(90,10).toString())


// E se eu quiser somar quantos numberos eu quiser, não so dois

const fsoma3=(n:number[]):number=>{
    let s:number=0
    n.forEach((elementos)=>{
        s+=elementos
    })
    return s
}

let numer:number[]=[10,20,30,40,50]

document.body.innerText = (fsoma3(numer).toString())
