// REST COM SPREAD

//AÍ vc quer criar uma função sei la com quantos numeros e vai ficar digitando
// parametro por parametro? assim:


// function fsoma(v1:number, v2:number, v3:number){
//     return v1+v2
// }

// document.body.innerText = (fsoma(10,20,30).toString())

//Não faz isso man, use o parametro rest, observe:

function fsoma2(...n:number[]){
    let s:number=0

    for(let elemento of n){
        s+= elemento 
    }
    // n.forEach((elemento)=>{s+=elemento})
    // return s
}

document.body.innerText = (fsoma2(10,20,30,40,50).toString())
