const texto = "Milkshake de banana @123"
const textoLimpo = texto.toLowerCase().replace(/[^a-z]/g, '')
let vogaisTotal = 0
const vogais = 'aeiou'

if (typeof textoLimpo === 'string') {
    for (let i = 0; i < textoLimpo.length; i++) {
        if (vogais.includes(textoLimpo[i])) {
            vogaisTotal++
        }
    }
}

console.log(`A quantidade de vogais nesse texto é: ${vogaisTotal}`)