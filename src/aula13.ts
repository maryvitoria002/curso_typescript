// FUNÇÕES PARTE 2

// Posso tornar parametros opcionais, so colocar eles igual a 0 (nesse caso n é opcional, so ja tem um valor atribuido e por isso n precisa
// necessariamente colocar outro). Pra ser opcional coloca a interrogação(?) antes dos dois pontos(:)

function soma(n1:number=0, n2?:number){
    if (n2){
        return n1 + n2;
    }
    return "Migo não tem o segundo numero"
}

document.body.innerText = soma(15,3).toString()

function novoUser(user:string, pass:string, nome?:string):void{
    // document.body.innerText = (`User:${user}`)
    // document.body.innerText = (`Pass:${pass}`)
    // document.body.innerText = (`Nome:${nome}`)

    let dados = {user,pass,nome}
    document.body.innerText = JSON.stringify(dados)
}

novoUser('br', '12')