document.getElementById("registroForm").addEventListener("submit",function(e){

let nombre = document.getElementById("nombre").value;

if(nombre.length < 3){
alert("El nombre es obligatorio");
e.preventDefault();
}

});