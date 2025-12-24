let intentos = 0;

const imagenesTristes = [
    "https://cataas.com/cat/sad?width=400&height=300",
    "https://cataas.com/cat/cry?width=400&height=300",
    "https://cataas.com/cat/grumpy?width=400&height=300",
    "https://cataas.com/cat?width=400&height=300&tag=sad",
    "https://cataas.com/cat?width=400&height=300&tag=cry"
];


const mensajes = [
    "¿Segura? 🥺",
    "Piénsalo mejor 💔",
    "di que si perita hermosa 😢",
    "Vamos, di que sí 😭",
    "Ya casi dices que sí perita bonita 😳"
];

const btnNo = document.getElementById("btnNo");
const pregunta = document.getElementById("pregunta");
const imagen = document.getElementById("imagen");

btnNo.addEventListener("mouseover", moverBoton);

function moverBoton() {
    intentos++;

    const x = Math.random() * 200 - 100;
    const y = Math.random() * 80 - 40;

    btnNo.style.transform = `translate(${x}px, ${y}px)`;

    pregunta.textContent = mensajes[intentos % mensajes.length];
    imagen.src = imagenesTristes[intentos % imagenesTristes.length];
}

function respuestaSi() {
    document.querySelector(".container").innerHTML = `
        <h1>¡Sabía que dirías que SÍ perita ! 😻💖</h1>
        <img src="https://cataas.com/cat/cute?width=400&height=300">
        <p>El va va va va 🐱🎉</p>
    `;
}
