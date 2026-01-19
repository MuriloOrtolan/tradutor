let inputTexto = document.querySelector(".input-texto")
let traducaoTexto = document.querySelector(".traducao")
let idioma = document.querySelector(".idioma")

async function traduzir() {
    let endereco = "https://api.mymemory.translated.net/get?q=" 
    + inputTexto.value 
    + "&langpair=pt-BR|"
    + idioma.value

    let resposta = await fetch(endereco)

    let dados = await resposta.json()

    traducaoTexto.textContent = dados.responseData.translatedText
    console.log(dados)
}

function ouvirVoz(){
    let voz = window.webkitSpeechRecognition //ferramenta de reconhecimento de voz e transcrição
    let reconhecimentoVoz = new voz() //criar uma nova instância do reconhecimento de voz (deixando pronta para uso)
    reconhecimentoVoz.lang = "pt-BR" //definir o idioma do reconhecimento de voz
    reconhecimentoVoz.onresult = (evento) => {
        let textoTranscrito = evento.results[0][0].transcript //pegar o texto transcrito do evento
        inputTexto.textContent = textoTranscrito //colocar o texto transcrito na área de texto
        traduzir()
    }
    reconhecimentoVoz.start() //iniciar o reconhecimento de voz
}


// fetch - fazer uma requisição para um servidor
// await - esperar a resposta do servidor
// async - função assíncrona que pode usar await
// json() - converter a resposta para json