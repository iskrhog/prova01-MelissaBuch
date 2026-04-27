const numeros = [12, 24, 3, 35, 98, 23]
let soma = 0

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 == 0) {
        soma += numeros[i]
    }
}

console.log("A soma dos pares é de: " + soma)