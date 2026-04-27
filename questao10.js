const lista = [12, 23, 36, 4, 5]

const listaOrdenada = [...lista].sort((a, b) => a - b)

const maior = listaOrdenada[listaOrdenada.length - 1]
const menor = listaOrdenada[0]

const diferenca = maior - menor

console.log("Maior: " + maior)
console.log("Menor: " + menor)
console.log("Diferença dos dois: " + diferenca)