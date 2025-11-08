// VARIAVEIS = É UM ESPAÇO DA MEMORIA DO COMPUTADOR QUE GUARDAMOS ALGO, UM NÚMERO, UMA LETRA, TEXTO, UMA IMAGEM   // O IDEAL É CADA FUNÇÃO TER UMA VARIÁVEL PARA FICAR MAIS ORGANIZADO
// FUNÇÃO = UM TRECHO DE CÓDIGO QUE SÓ É EXECUTADO QUANDO É CHAMADO
//fetch = a ferrmenta que vai até o servidor buscar a informação
//ASYNC = Avisa o javascrpit que função vai acessar o servidor
//await - diz para o javascript demorar uns 2 segundos e pede para esperar para sair do computador, pedir informação do servidor
// .json() = formato padrão e o mais conhecido da internet para programar
// "&lang" e "&units" são os conversaores de unidades do próprio site que altera o idioma para português (&lang) e para graus celcius (&units=metric)
//document.queryselector = porque quer procurar uma classe
//innerHTML = quando queremos colocar alguma variável dentro do HTML, quase se altera um TEXTO
//.src = altera uma imagem via queryselector



let = futurodev = "Futuro Dev!!"
console.log(futurodev)

let chave = "b55aaf65d0366dd0cea9a539d3427ff5"

function colocaNaTela(dados){
    
    console.log(dados)

    document.querySelector(".cidade").innerHTML = "Tempo em " + dados.name
    document.querySelector(".temp").innerHTML = "Temperatura: " + Math.floor(dados.main.temp ) + "°C"
    document.querySelector(".descricao").innerHTML = dados.weather[0].description
    document.querySelector(".umidade").innerHTML = "Umidade Rel. Ar: " + Math.floor(dados.main.humidity ) + "%"
    document.querySelector(".tempMax").innerHTML = "Temp. Max.: " + Math.floor(dados.main.temp_max ) + "°C"
    document.querySelector(".tempMin").innerHTML = "Temp. Min.: " + Math.floor(dados.main.temp_min ) + "°C"
    document.querySelector(".sensacao-termica").innerHTML = "Sensação Térmica: " + Math.floor(dados.main.feels_like) + "°C"
    document.querySelector(".icone").src = "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png"

    }

        async function buscarCidade(cidade){ //SERVER PARA BUSCAR A CIDADE//
     let dados = await fetch(
        "https://api.openweathermap.org/data/2.5/weather?q=" + cidade + "&appid=" + chave  +
        "&lang=pt_br" +
        "&units=metric" 
    )
    .then( resposta => resposta.json()
    
    )
    colocaNaTela (dados)
    console.log(dados)
}

function cliqueiNoBotao(){ //BUSCAR SOMENTE O NOME DA CIDADE dentro do input//
    let cidade = document.querySelector(".input-cidade").value

    buscarCidade(cidade)
}

