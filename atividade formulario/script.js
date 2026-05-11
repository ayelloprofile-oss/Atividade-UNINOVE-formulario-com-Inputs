function dadosCadastrais() {

    let nome = document.getElementById("nomecompleto").value

    let RG = document.getElementById("RG").value

    let telefone = document.getElementById("telefone").value


    localStorage.setItem("nomeCliente", nome)

    localStorage.setItem("rgCliente", RG)

    localStorage.setItem("telefoneCliente", telefone)


    window.location.href = "informacoesAluguel.html"
}



function dadosAlugar() {

    let dias = Number(document.getElementById("tempoComCarro").value)

    let carro = document.querySelector('input[name="modelosCarros"]:checked')


    if(carro == null){

        alert("Escolha um carro")

        return
    }


    let valor = dias * 90


    localStorage.setItem("diasAlugados", dias)

    localStorage.setItem("carroEscolhido", carro.value)

    localStorage.setItem("valorTotal", valor)


    window.location.href = "reverInformacoes.html"
}



let resultado = document.getElementById("resultado")


if(resultado){

    let nome = localStorage.getItem("nomeCliente")

    let rg = localStorage.getItem("rgCliente")

    let telefone = localStorage.getItem("telefoneCliente")

    let carro = localStorage.getItem("carroEscolhido")

    let dias = localStorage.getItem("diasAlugados")

    let valor = localStorage.getItem("valorTotal")


    resultado.innerHTML = `

    <h3>Resumo do aluguel</h3>

    Nome: ${nome} <br><br>

    RG: ${rg} <br><br>

    Telefone: ${telefone} <br><br>

    Carro escolhido: ${carro} <br><br>

    Dias alugados: ${dias} <br><br>

    Valor total: R$ ${valor}

    `
}