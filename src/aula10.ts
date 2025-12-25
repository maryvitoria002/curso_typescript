// NULL (tipo nulo) - UNDEFINED (indefinido) - UNKNOWN (desconhecido)

//null é um valor, porém é um valor nulo

let vnome:string|null
vnome=null
document.body.innerText = (vnome)

//undefined: É um tipo que tem um único valor: undefined. 
// É usado quando uma variável é declarada, mas não foi atribuído nenhum valor. 
// Portanto, se você declarar uma variável sem atribuir um valor a ela, 
// o TypeScript atribuirá automaticamente o valor undefined.

let vnome2
document.body.innerText = (vnome2)

// unknown: É um tipo que é usado para representar qualquer valor. 
// Isso é semelhante ao tipo any, mas é mais seguro. Se você tem uma 
// variável do tipo unknown, você precisa fazer uma verificação de tipo 
// antes de poder usá-la como um valor específico. Isso ajuda a evitar 
// erros em tempo de execução (pode receber qualquer coisa, mas só podem 
// ser atribuidas a variaveis do tipo any e unknown).

let vname = "Bruno"
let vnome3 = vname

let vnome4:unknown=10
let vnum = vnome3
document.body.innerText = (vnome4)

// Posso atribuir um unknown a outra variavel, desde q ela n tenha um tipo, 
// ai ela tbm fica como unknown

