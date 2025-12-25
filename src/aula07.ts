// array

let coisas:(number | string)[] = [1,2,3, "teste"]

//tupla
const coisax:[string,number, boolean]=["corda", 10, true]
coisax[2] = false
coisax.push("kit medico", 5, true)
coisax = coisas


document.body.innerText = (coisax.toString())
// document.body.innerText = (coisax[2].toString())
