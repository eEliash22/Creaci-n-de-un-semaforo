let ciclo = 0;
let intervalo = null;
let fase = 1;
const duracionFase = 5000; // 5 segundos

const semaforos = {
  T1: document.querySelectorAll("#T1 .luz"),
  T2: document.querySelectorAll("#T2 .luz"),
  T3: document.querySelectorAll("#T3 .luz"),
  T4: document.querySelectorAll("#T4 .luz")
};

function iniciarSemaforo() {
  if (!intervalo) {
    cambiarFase();
    intervalo = setInterval(cambiarFase, duracionFase);
  }
}

function detenerSemaforo() {
  clearInterval(intervalo);
  intervalo = null;
}

function resetearSemaforos() {
  Object.values(semaforos).forEach(luces => {
    luces.forEach(luz => luz.classList.remove("activa", "rojo", "amarillo", "verde"));
  });
}

function setSemaforo(id, color) {
  resetearSemaforos();
  const luces = semaforos[id];
  luces.forEach(luz => luz.classList.remove("activa", "rojo", "amarillo", "verde"));
  if (color === "verde") luces[2].classList.add("activa", "verde");
  else if (color === "amarillo") luces[1].classList.add("activa", "amarillo");
  else if (color === "rojo") luces[0].classList.add("activa", "rojo");
}

function cambiarFase() {
  resetearSemaforos();

  switch (fase) {
    case 1:
      setSemaforo("T1", "verde");
      setSemaforo("T2", "verde");
      setSemaforo("T3", "rojo");
      setSemaforo("T4", "rojo");
      document.getElementById("direccionActiva").textContent = "Norte-Sur";
      break;

    case 2:
      setSemaforo("T1", "amarillo");
      setSemaforo("T2", "amarillo");
      setSemaforo("T3", "rojo");
      setSemaforo("T4", "rojo");
      break;

    case 3:
      setSemaforo("T1", "rojo");
      setSemaforo("T2", "rojo");
      setSemaforo("T3", "verde");
      setSemaforo("T4", "verde");
      document.getElementById("direccionActiva").textContent = "Este-Oeste";
      break;

    case 4:
      setSemaforo("T3", "amarillo");
      setSemaforo("T4", "amarillo");
      setSemaforo("T1", "rojo");
      setSemaforo("T2", "rojo");
      break;
  }

  fase++;
  if (fase > 4) {
    fase = 1;
    ciclo++;
    document.getElementById("contadorCiclos").textContent = ciclo;
  }
}
