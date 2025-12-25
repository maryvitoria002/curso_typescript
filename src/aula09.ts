enum dias{
    domingo=0,
    segunda=1,
    terca=2,
    quarta=3,
    quinta=4,
    sexta=5,
    sabado=6,

}

// document.body.innerText=(dias[1])
// const d=new Date()
// document.body.innerText=(dias[d.getDay()])

// enum cores{
//     branco="#fff",
//     preto="#000",
//     vermelho="#f00",
//     verde="#0f0",
//     azul="#00f",
// }

// document.body.innerText=(cores.branco)
// document.body.innerText=(cores['branco'])

enum tipoUsuario{
    USER,
    ADMIN,
    SUPER
}

document.body.innerText=(tipoUsuario.SUPER)

let tp:tipoUsuario=tipoUsuario.USER


