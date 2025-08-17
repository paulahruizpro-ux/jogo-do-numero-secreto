let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function numeroPorExtenso (numero) {
    const extenso = ['zero','uma', 'duas', 'três', 'quatro', 'cinco','seis','sete', 'oito', 'nove', 'dez'];
    return extenso[numero] || numero;
}

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value; //pega o valor do chute que foi dado pelo usuário
    if (chute == numeroSecreto) { // se chute é igual ao n secreto executa a função exibir mensagem na tela
        exibirTextoNaTela('h1', 'Acertou!');
// o let é usado dentro da função para funcionar só quando ela roda
// para que possam ser recriadas cada vez que a função for chamada
            let tentativaTexto = numeroPorExtenso(tentativas); //converter os numeros de tentativas para texto extenso
            let tentativaLabel = tentativas === 1? 'tentativa' : 'tentativas'; //decide se usa singularou plural com base na quantidade de tentativas
            let mensagemTentativas = `Você descobriu o número secreto com ${tentativaTexto} ${tentativaLabel}!`; // cria frase final com numero de tentativas
            exibirTextoNaTela('p', mensagemTentativas);
            document.getElementById('reiniciar').removeAttribute('disabled'); // reativa o botão de novo jogo para jogar novamente

            palavraTentativa = `${tentativaTexto} ${tentativaLabel}`; // cria a variável que junta o numero por extenso + a palavra tentativa/s
        } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior');
        } 
        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length; // variável que armazena/ conta o número de elementos que existem no array lista de n sorteados

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = []; // se todos os numeros possiveis foram sorteados a lista zera
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio(); // se a lista de numeros sorteados incluir o numero chutado, deve gerar um n aleatório
    } else { // se numero n ta na lista ainda..
        listaDeNumerosSorteados.push(numeroEscolhido); // incluir o numero na lista
        console.log(listaDeNumerosSorteados)
        return numeroEscolhido; // gera novamente um numero
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true)
}







