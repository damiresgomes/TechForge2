const prompt = require ("prompt-sync")();


function receber(){
    let nome = prompt("Informe o nome: ");
    let nota;
    do{
        nota = Number(prompt("Informe a nota: "));
        if (nota < 0 || nota > 10){
            console.log("Nota Incorreta")
        }

    }while (nota < 0 || nota > 10)
    apresentar (nome, nota)
}

function apresentar (nome, nota){
    console.log("Nota Correta!")
}

receber();