const btnlistar = document.getElementById("btnlistar");
const btnverificar = document.getElementById("btnverificar");
const btnlimpar = document.getElementById("btnlimpar");
const resultado = document.getElementById("resultado");

const diasSemana = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

function formatarData(dataTexto) {
    const partes = dataTexto.split("-"); //separa os numeros com o tracinho
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function diaDaSemana(dataTexto) {
    const partes = dataTexto.split("-");
    const data = new Date(partes[0], partes[1] - 1, partes[2]);
    return diasSemana[data.getDay()];
}

function buscarFeriados(ano) {
    const url = `https://brasilapi.com.br/api/feriados/v1/${ano}`; //link q peguei os feriados
    return fetch(url).then(response => response.json());
}

btnlistar.addEventListener("click", event => {
    event.preventDefault(); //nao deixa o navegador recarregar a pg
    const valorAno = document.getElementById("anoInput").value.trim();

    if (valorAno === "") {
        alert("Por favor, insira um ano.");
        return;
    }

    buscarFeriados(valorAno)
        .then(feriados => {
            //se o ano for invalido, a api nao faz uma lista
            if (!Array.isArray(feriados)) {
                alert("Ano inválido ! Tente algo de 1900 à 2199.");
                resultado.textContent = "";
                return;
            }

            resultado.innerHTML = ""; //limpa o que foi feito

            //forEach repete o codigo p cada feriado da lista
            feriados.forEach(feriado => {
                const linha = document.createElement("p"); //paragrafo novo
                linha.textContent = `${formatarData(feriado.date)} (${diaDaSemana(feriado.date)}) - ${feriado.name}`;
                resultado.appendChild(linha);
            });
        })
        .catch(erro => {
            alert("Erro ao buscar os feriados. Tente novamente.");
            console.error(erro);
            resultado.textContent = "";
        });
});

btnverificar.addEventListener("click", () => {
    const valorData = document.getElementById("dataInput").value;

    if (valorData === "") {
        alert("Por favor, escolha uma data.");
        return;
    }

    const ano = valorData.split("-")[0]; //pega so o ano da data escolhida

    buscarFeriados(ano)
        .then(feriados => {
            const encontrado = feriados.find(feriado => feriado.date === valorData);

            if (encontrado) {
                resultado.textContent = `${formatarData(valorData)} é feriado: ${encontrado.name}!`;
            } else {
                resultado.textContent = `${formatarData(valorData)} (${diaDaSemana(valorData)}) não é feriado nacional.`;
            }
        })
        .catch(erro => {
            alert("Erro ao buscar os feriados. Tente novamente.");
            console.error(erro);
            resultado.textContent = "";
        });
});

btnlimpar.addEventListener("click", () => {
    document.getElementById("anoInput").value = "";
    document.getElementById("dataInput").value = "";
    resultado.textContent = "";
});