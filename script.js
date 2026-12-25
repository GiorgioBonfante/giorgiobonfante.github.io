document.getElementById("anno").textContent = new Date().getFullYear();

const totale = 94;
let corrente = 1;

// Testi opzionali: scrivi solo per le foto che vuoi commentare
const didascalie = {
    1: "Testo della prima foto",
    2: "Testo della seconda foto"
};

const img = document.getElementById("foto");
const testo = document.getElementById("didascalia");
const contatore = document.getElementById("contatore");

function mostra(n) {
    corrente = ((n - 1 + totale) % totale) + 1;
    img.src = "foto/foto-" + corrente + ".jpg";
    img.alt = "Foto " + corrente;
    testo.textContent = didascalie[corrente] || "";
    contatore.textContent = corrente + " / " + totale;

    // carica in anticipo la foto successiva
    const prossima = (corrente % totale) + 1;
    new Image().src = "foto/foto-" + prossima + ".jpg";
}

document.getElementById("prec").addEventListener("click", () => mostra(corrente - 1));
document.getElementById("succ").addEventListener("click", () => mostra(corrente + 1));

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mostra(corrente - 1);
    if (e.key === "ArrowRight") mostra(corrente + 1);
});

mostra(1);


