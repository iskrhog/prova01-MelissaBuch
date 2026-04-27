const palavra = 'Anna'.toLowerCase()
let palavraInversa = ""
let letra = ""

for (let i = palavra.length - 1; i >= 0; i--) {
    letra = palavra[i]
    palavraInversa += letra
}

if (palavraInversa === palavra) {
    console.log("Essa palavra é um palíndromo.")
} else {
    console.log("Essa palavra não é um palíndromo.")
}