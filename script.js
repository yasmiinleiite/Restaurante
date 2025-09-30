// Para dar a funcionalidade do HTML, preciso: 
// 1 - Pegar os elementos selecionados ou inseridos pelo usuário 
// 2 - Identificar quais os pontos de ligação do scripts para o html, usando os IDs
// para fazer essa ligação 
// 3 - Exibir a resposta final para meu usuário 
// parse int: pega o valor e converte para int 

function calcularTotal() { // esta chamando a função do html
    let precoPrato = parseInt(document.getElementById('prato').value);
    // getElementByIdeu procuro onde esta aquele elemento com aquele mesmo nome no html
    let quantidade = parseInt(document.getElementById('quantidade').value); 
    // pega o valor atribuido ao campo de quantidade
    
    if (quantidade<0){
        document.getElementById('resultado').textContent = 'Insira uma quantidade válida, por favor!'
    } 
    else if (isNaN(quantidade)){
        document.getElementById('resultado').textContent = 'Insira uma quantidade válida, por favor!'
    }
    else if (quantidade>10){
        document.getElementById('resultado').textContent = 'Insira uma quantidade até 10, por favor!'
    }
    else if(precoPrato === 0){
        document.getElementById('resultado').textContent = 'Selecione um prato, por favor!'
    } else{ 
    // textContent = o que vai aprecer pro usuário, o html recebe essa informação 
        let total = precoPrato * quantidade;
        // faço a varregura no HTML e vejo onde tem uma tag chamada "resultado" 
        // insiro o texto com o textcontent
        // toFixed(2) são duas casas decimais 
        document.getElementById('resultado').textContent = 'O total da sua compra é ' + total.toFixed(2);  
        // esse 2 no () significa a quantidade de casas decimais que estou permitindo vizualizar
    }


}