/* =========================
   ELEMENTOS
   ========================= */

const musicaFondo = document.getElementById("musicaFondo");
const botonMusica = document.getElementById("botonMusica");
const botonComenzar = document.getElementById("comenzar");
const botonContinuarAlucard = document.getElementById("continuarAlucard");
const botonContinuarJotaro = document.getElementById("continuarJotaro");
const botonContinuarDespuesJotaro = document.getElementById("continuarDespuesJotaro");
const botonContinuarKaiser = document.getElementById("continuarKaiser");
const botonContinuarDespuesKaiser = document.getElementById("continuarDespuesKaiser");
const botonContinuarFinal = document.getElementById("continuarFinal");

const pantallaInicio = document.querySelector(".inicio");
const pantallaAlucard = document.querySelector(".alucard");
const mensajeAlucard = document.querySelector(".mensaje-alucard");
const pantallaJotaro = document.querySelector(".jotaro");
const mensajeJotaro = document.querySelector(".mensaje-jotaro");
const pantallaKaiser = document.querySelector(".kaiser");
const mensajeKaiser = document.querySelector(".mensaje-kaiser");
const granFinal = document.querySelector(".gran-final");

/* =========================
   FUNCIÓN DE TRANSICIÓN
   ========================= */

function cambiarPantalla(pantallaActual, pantallaNueva) {
	pantallaActual.classList.add("transicion-salida");

	setTimeout(function () {
		pantallaActual.style.display = "none";
		pantallaActual.classList.remove("transicion-salida");
		pantallaNueva.style.display = "flex";
		pantallaNueva.classList.add("transicion-entrada");

		setTimeout(function () {
			pantallaNueva.classList.remove("transicion-entrada");
		}, 900);
	}, 500);
}

/* =========================
   BOTÓN COMENZAR
   ========================= */

botonComenzar.addEventListener("click", function () {
	musicaFondo.volume = 0.6;

	musicaFondo.play()
		.then(function () {
			console.log("Música iniciada correctamente.");
		})
		.catch(function (error) {
			console.log("No se pudo iniciar la música:", error);
		});

	cambiarPantalla(pantallaInicio, pantallaAlucard);
});

/* =========================
   CONTROL DE MÚSICA
   ========================= */

botonMusica.addEventListener("click", function () {
	if (musicaFondo.paused) {
		musicaFondo.play();
		botonMusica.textContent = "🔊";
	} else {
		musicaFondo.pause();
		botonMusica.textContent = "🔇";
	}
});

/* =========================
   FLUJO DE PANTALLAS
   ========================= */

botonContinuarAlucard.addEventListener("click", function () {
	cambiarPantalla(pantallaAlucard, mensajeAlucard);
});

botonContinuarJotaro.addEventListener("click", function () {
	cambiarPantalla(mensajeAlucard, pantallaJotaro);
});

botonContinuarDespuesJotaro.addEventListener("click", function () {
	cambiarPantalla(pantallaJotaro, mensajeJotaro);
});

botonContinuarKaiser.addEventListener("click", function () {
	cambiarPantalla(mensajeJotaro, pantallaKaiser);
});

botonContinuarDespuesKaiser.addEventListener("click", function () {
	cambiarPantalla(pantallaKaiser, mensajeKaiser);
});

botonContinuarFinal.addEventListener("click", function () {
	cambiarPantalla(mensajeKaiser, granFinal);
});
