let numeros: number[] = [20, 30, 40]

// let numerous:Array<number | string> = [20, 30, 40]

// let numiros: (number | string)[]= [20,30,40, "Bruno"]

//adiciona no final
numeros.push(10)

//adiciona no inicio
numeros.unshift(10)

// remove do final
numeros.pop()

// remove do inicio
numeros.shift()

// serve só pra ler, da pra modificar n
let numeros_ro:ReadonlyArray<number>=[100,200,300]

document.body.innerText = (numeros_ro.toString())
