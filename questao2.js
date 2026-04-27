let lista = [10, 21, 3, 445, 96]
let numPares = 0

for (let i = 0; i < lista.length; i++) {
    if ((lista[i] % 2) === 0) {
        numPares ++
    }
}

console.log("Quantidade de números pares: " + numPares)