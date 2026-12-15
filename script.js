document.querySelector(".btn-primary").addEventListener("click", function(){
let senha=document.querySelector("#senha").value;
let login=document.querySelector("#login").value;

if (senha!=="9290" || login!=="cristiana.santos"){
alert("Erro! Verifique os dados fornecidos");}
 else{
alert("Acesso permitido");}
});
document.querySelector("#inicio").addEventListener("click", function(){
window.location.href = "devikiteste.html";
});