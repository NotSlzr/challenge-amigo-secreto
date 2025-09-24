// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let arrayAmigos = [];

// Función que agrega "amigos" a la lista
function agregarAmigo() {
    let input = document.getElementById('amigo');
    let nombre = input.value.trim();

    // Condición que valida nombres con letras mayúsculas/minúsculas, espacios, apóstrofes y guion
    const regex = /^[A-Za-zÑñÁáÉéÍíÓóÚú]+(?:[\s'-][A-Za-zÑñÁáÉéÍíÓóÚú]+)*$/;

    // Valida caracteres no permitidos
    if (!regex.test(nombre)) {
        alert(`El nombre ingresado "${nombre}" no es válido, intenta nuevamente`);
        return;
    }

    // Verifica nombre repetido
    if (arrayAmigos.includes(nombre)) {
        alert(`El nombre "${nombre}" ya fue ingresado a la lista, intenta con uno distinto`);
    } else {
        arrayAmigos.push(nombre);
        mostrarLista();
        input.value = "";
    }
}

// Función que muestra la lista de amigos ingresados
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    for (let i = 0; i < arrayAmigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = arrayAmigos[i];
        lista.appendChild(li);
    }
}

// Función que sortea los amigos secretos (todos emparejados)
function sortearAmigo() {
    if (arrayAmigos.length < 3) {
        alert("La cantidad de amigos ingresados NO es suficiente para realizar el sorteo");
        return;
    }

    // Creamos una copia y la mezclamos aleatoriamente
    let mezclados = [...arrayAmigos];
    mezclados.sort(() => Math.random() - 0.5);

    // Asegurar que nadie se toque a sí mismo
    for (let i = 0; i < arrayAmigos.length; i++) {
        if (arrayAmigos[i] === mezclados[i]) {
            // Si alguien se toca a sí mismo, rehacemos el sorteo
            return sortearAmigo();
        }
    }

    // Construir resultados
    let resultadoHTML = "";
    for (let i = 0; i < arrayAmigos.length; i++) {
        resultadoHTML += `${arrayAmigos[i]} → ${mezclados[i]}<br>`;
    }

    document.getElementById("resultado").innerHTML = resultadoHTML;
}

// Limpia la lista y el resultado
function limpiaLista() {
    arrayAmigos = [];
    mostrarLista();
    document.getElementById('resultado').innerHTML = "";
}
