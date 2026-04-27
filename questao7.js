let contarFrequencia = (lista) => {

    const frequencia =  {}

    lista.forEach(numero => {
        if (numero) {
            frequencia[numero] = (frequencia[numero] || 0) + 1
        }
    })

    for (const [numero, contagem] of Object.entries(frequencia)) {
        console.log(`${numero}: ${contagem}`)
    }
}

const lista = [12, 4, 4, 45, 5, 6, 6, 12, 12, 12, 5, 100, 1]

contarFrequencia(lista)