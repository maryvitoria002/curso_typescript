let nvalor:number
let svalor:string
let uvalor:unknown


uvalor=10
svalor="10"



let xona = (uvalor as number).toString()

nvalor = parseInt(svalor)

// svalor = nvalor.toString()

// nvalor=<number><unknown>svalor

// // nvalor=<number>uvalor
// svalor=<string>uvalor
// svalor+=10

document.body.innerText=(typeof(svalor))
document.body.innerText=(nvalor.toString())

