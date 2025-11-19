let somar = 0
function somarNotas() {
    let primeiro = Number(inPrimeiro.value);
    let segundo = Number(inSegundo.value);
    let terceiro = Number(inTerceiro.value);

    //Calcular a somatória dos trimestres
    somar = primeiro+segundo+terceiro;

    // Mostrar Resultados
    outCalculo.innerText= "Sua somatória é: " + somar.toFixed(2);
}

    //Média total
function calcularMedia() {
    let media = somar/3;
    
    //Mostrar média
    outMedia.innerText= "Sua média total é: " + media.toFixed(2);

    if(media>=7) {
        outMedia.innerText= "Sua média total é: " + media.toFixed(2) +  " Você está aprovado!🥳";
    }
    else {
        outMedia.innerText= "Sua média total é: " + media.toFixed(2) +  " Você precisará de recuperação! 😭😢";
    }

}


