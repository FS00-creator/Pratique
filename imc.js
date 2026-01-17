function calcular(){
    let altura = document.getElementById("altura").value;
    let peso = document.getElementById("peso").value;

    let imc = peso / (altura * altura);
                if (imc < 18.5) {
                    classificacao = "Abaixo do peso!";
                } else if (imc >= 18.5 && imc <= 24.9) {
                    classificacao = "com o peso normal!";
                } else if (imc >= 25 && imc <= 29.9) {
                    classificacao = "com sobrepeso!";
                } else {
                    classificacao = "Obeso!";;
                }
    document.getElementById("resultado").textContent = "Seu IMC é: " + imc + ". Logo você está " + classificacao;
}