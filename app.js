// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];
let amigo =[];

function agregarAmigo(){
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();
    
    if (nombre === ""){
        alert ("Por favor, inserte un nombre.");
        return;
    }

//agregar a la lista
amigos.push(nombre);
//Mostrar la lista de nombres
actualizarLista();
//Limpiar el campo de entrada
input.value="";
}

//Mostrar la lista en pantalla

function actualizarLista(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    for (let i = 0; i< amigos.length; i++){
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function sortearAmigo (){
    if (amigos.length === 0){
        alert("La lista está vacía. Agrega al menos un nombre.");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSecreto = amigos[indiceAleatorio];

    document.getElementById("resultado").textContent = `El amigo secreto es: ${amigoSecreto}`;
}

