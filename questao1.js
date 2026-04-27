let lista = [8, 6, 9, 4, 12]
let somaTotal = 0

for (let i = 0; i < lista.length; i++) {
    somaTotal += lista[i]
}

let media = somaTotal / lista.length

console.log("Média: " + media)