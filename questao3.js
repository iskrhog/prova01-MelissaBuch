const lista = [45, 102, 33, 54, 200]

const listaOrdenada = [...lista].sort((a, b) => a - b)

const maior = listaOrdenada[listaOrdenada.length - 1]

console.log("Maior: " + maior)