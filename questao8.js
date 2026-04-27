let contarFrequencia = (string) => {
    const palavraLimpa = string.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
    const Palavra = palavraLimpa.split("")

    const frequencia =  {}

    Palavra.forEach(palavra => {
        if (palavra) {
            frequencia[palavra] = (frequencia[palavra] || 0) + 1
        }
    })

    for (const [palavra, contagem] of Object.entries(frequencia)) {
        console.log(`${palavra}: ${contagem}`)
    }
}

const palavra = "Banana"

contarFrequencia(palavra)