let dados={
    nome:"Brunette",
    idade:19,
    status:"A",
    ola:()=>{document.body.innerText = ("Oi")},
    info:(p:string)=>{document.body.innerText = (p)}
}

document.body.innerText = (dados.nome)
dados.nome = "affs"

dados.info("rs")