let palavra = "Raposa"
let palavraInversa = ""
let letra = ""

for (let i = palavra.length - 1; i >= 0; i--) {
    letra = palavra[i]
    palavraInversa += letra
}

console.log("Palavra inversa: " + palavraInversa)