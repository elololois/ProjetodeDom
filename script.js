const titulo = document.getElementById("ProjetoDom");
const botoes = document.querySelectorAll("botao");
const botao = document.getElementById("botao");
const paragrafo = document.getElementById("Bem-Vindo! Esse é um projeto de dom!");
console.log(titulo);
console.log(botoes);
//falta o 1 botão

titulo.textContent = "Eu tenho o DOM de manipular DOM";
   


botao.addEventListener("click",() => {
    
     alert("Você apertou o botão!")
    paragrafo.classList.toggle("ativo");
})