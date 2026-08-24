let alunos = [];


function cadastrar() {

    let nome = document.getElementById("nome").value;

    let nota1 = Number(document.getElementById("nota1").value);

    let nota2 = Number(document.getElementById("nota2").value);


    let media = (nota1 + nota2) / 2;

    let status;


    if (media >= 7) {

        status = "Aprovado";

    } else if (media >= 4) {

        status = "Em Recuperação";

    } else {

        status = "Reprovado";

    }


    alunos.push(nome + " - " + status);


    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";

    alert("Aluno cadastrado!");
}


function relatorio() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";


    for (let i = 0; i < alunos.length; i++) {

        lista.innerHTML += "<li>" + alunos[i] + "</li>";

    }

}