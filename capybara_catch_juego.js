// ---------------------
// VARIABLES GLOBALES
// ---------------------
let cnv;
let puntaje = 0;
let totalMovimientos = 0;
let acumuladorDistancia = 0;
let ranking = [];

let yaGuardo = false;
let guardandoPuntaje = false;

let estado = "nombre";
let estadoAnterior = "";

let input;
let nombreJugador = "";


let capy1, capy2, capy3, capy4, capy5;

let jugarJugar, fondo, imgPerdiste;

let personajeSeleccionado = null;
let objetos = [];

let imgBotella, imgLata, imgPapel;
let imgHoja, imgRama, imgAgua, imgFruta;
let imgCreditos;
let imgGanasteTiempo;
let imgPerdisteTiempo;

// Storytelling
let portada, historia1, historia2, historia3, reglas;

// --- CRONÓMETRO ---
let tiempoTotal = 60;
let tiempoRestante = 60;
let tiempoInicio = 0;
let cronometroActivo = false;


// ---------------------
// PRELOAD
// ---------------------
function preload() {
  jugarJugar = loadImage("img/principal.png");
  capy1 = loadImage("img/capy-spa.png");
  capy2 = loadImage("img/capy-abeja.png");
  capy3 = loadImage("img/capy-pez.png");
  capy4 = loadImage("img/capy-naranja.png");
  capy5 = loadImage("img/capy-tabla.png");

  // Objetos buenos
  imgHoja = loadImage("img/hoja.png");
  imgRama = loadImage("img/rama.png");
  imgAgua = loadImage("img/agua.png");
  imgFruta = loadImage("img/manzana.png");

  // Objetos malos
  imgBotella = loadImage("img/sky.png");
  imgLata = loadImage("img/lata.png");
  imgPapel = loadImage("img/papel.png");

  // Pantallas finales
  imgPerdiste = loadImage("img/perdiste.jpg");
  imgGanasteTiempo = loadImage("img/ganador.png");
  imgPerdisteTiempo = loadImage("img/perdio.png");

  // Storytelling
  portada = loadImage("img/portada.jpg");
  historia1 = loadImage("img/historia1.jpg");
  historia2 = loadImage("img/historia2.jpg");
  historia3 = loadImage("img/historia3.jpg");
  reglas = loadImage("img/reglas.jpg");

  fondo = loadImage("img/fondo.png");
  imgCreditos = loadImage("img/creditos.png");
}

// ---------------------
// SETUP
// ---------------------
function setup() {
  cnv = createCanvas(400, 550);
  cnv.parent("contenedorJuego");
  imageMode(CENTER);
  textAlign(CENTER, CENTER);
  textSize(24);

  input = createInput("");
  input.parent("contenedorJuego");
  input.size(220);
  input.class("inputNombre");
  input.attribute("placeholder", "Escribe tu nombre");
  posicionarInputNombre();
}

function posicionarInputNombre() {
  if (!input) return;
  const anchoInput = 220;
  input.position(width / 2 - anchoInput / 2, height / 2 - 5);
}

// ---------------------
// MOVIMIENTOS TOTALES DEL JUGADOR
// ---------------------
function movimientos(cantidad = 1) {
  if (estado !== "juego") return;
  totalMovimientos += cantidad;
}

function reiniciarVariablesPartida() {
  puntaje = 0;
  totalMovimientos = 0;
  acumuladorDistancia = 0;
  objetos = [];
  yaGuardo = false;
  guardandoPuntaje = false;
  tiempoRestante = tiempoTotal;
  tiempoInicio = millis();
  cronometroActivo = false;
  if (personajeSeleccionado) {
    personajeSeleccionado.x = width / 2;
    personajeSeleccionado.vidas = 3;
    personajeSeleccionado.estado = "normal";
    personajeSeleccionado.tiempoDaño = 0;
  }
}

function reiniciarTodoAlInicio() {
  limpiarFormulario();
  nombreJugador = "";
  personajeSeleccionado = null;
  reiniciarVariablesPartida();
  estado = "nombre";
}

// ---------------------
// DRAW
// ---------------------
function draw() {
  background(255);
  textAlign(CENTER, CENTER);

  if (estado === "ranking") pantallaRanking();
  else if (estado === "nombre") pantallaNombre();
  else if (estado === "titulo") pantallaTitulo();
  else if (estado === "historia1") pantallaHistoria1();
  else if (estado === "historia2") pantallaHistoria2();
  else if (estado === "historia3") pantallaHistoria3();
  else if (estado === "reglas") pantallaReglas();
  else if (estado === "inicio") pantallaInicio();
  else if (estado === "seleccion") pantallaSeleccion();
  else if (estado === "juego") pantallaJuego();
  else if (estado === "finalPerdio") pantallaFinalPerdio();
  else if (estado === "finalGano") pantallaFinalGano();
  else if (estado === "creditos") pantallaCreditos();

  estadoAnterior = estado;
}

// ---------------------
// PANTALLAS
// ---------------------
function pantallaNombre() {
  background(240);
  posicionarInputNombre();
  input.show();

  fill(50);
  textSize(26);
  text("Bienvenido/a", width / 2, height / 2 - 80);

  textSize(20);
  text("Escribe tu nombre:", width / 2, height / 2 - 40);

  // Botón GUARDAR
  fill(80, 160, 80);
  rect(width / 2 - 70, height / 2 + 100, 140, 45, 10);

  fill(255);
  textSize(20);
  text("GUARDAR", width / 2, height / 2 + 122);
}

function botonSiguiente() {
  fill(255, 220, 150);
  ellipse(width - 60, height - 60, 100, 100);
  fill(50);
  textAlign(CENTER, CENTER);
  textSize(20);
  text("Siguiente", width - 60, height - 60);
}

function pantallaTitulo() {
  input.hide();
  image(portada, width / 2, height / 2, width, height);
  botonSiguiente();
}

function pantallaHistoria1() {
  input.hide();
  image(historia1, width / 2, height / 2, width, height);
  botonSiguiente();
}

function pantallaHistoria2() {
  input.hide();
  image(historia2, width / 2, height / 2, width, height);
  botonSiguiente();
}

function pantallaHistoria3() {
  input.hide();
  image(historia3, width / 2, height / 2, width, height);
  botonSiguiente();
}

function pantallaReglas() {
  input.hide();
  image(reglas, width / 2, height / 2, width, height);
  botonSiguiente();
}

function pantallaInicio() {
  input.hide();
  imageMode(CENTER);
  image(jugarJugar, width / 2, height / 2, width, height);

  fill(0, 150);
  rect(width / 2 - 80, height / 2 + 50, 160, 50, 10);
  fill(255);
  textSize(24);
  text("JUGAR", width / 2, height / 2 + 75);

  fill(0, 150);
  rect(width / 2 - 80, height / 2 + 100, 160, 50, 10);
  fill(255);
  text("CRÉDITOS", width / 2, height / 2 + 125);
}

function pantallaSeleccion() {
  input.hide();
  background(200, 230, 255);
  textSize(24);
  text("Elegí tu capybara", width / 2, 50);
  image(capy1, width * 0.2, height / 2, 100, 100);
  image(capy2, width * 0.4, height / 2, 100, 100);
  image(capy3, width * 0.6, height / 2, 100, 100);
  image(capy4, width * 0.8, height / 2, 100, 100);
}

function pantallaJuego() {
  input.hide();

  if (estadoAnterior !== "juego") {
    reiniciarVariablesPartida();
    cronometroActivo = true;
  }

  if (cronometroActivo) {
    tiempoRestante = floor(tiempoTotal - (millis() - tiempoInicio) / 1000);
  }

  if (tiempoRestante <= 0) {
    tiempoRestante = 0;
    finalizarPartida(puntaje >= 100);
    return;
  }

  image(fondo, width / 2, height / 2, width, height);

  if (frameCount % 40 === 0) {
    let tipo = int(random(7));
    objetos.push(new Objeto(tipo));
  }

  for (let i = objetos.length - 1; i >= 0; i--) {
    let obj = objetos[i];
    obj.mover();
    obj.dibujar();

    if (obj.colisiona(personajeSeleccionado)) {
      if (obj.tipo === 0) puntaje += 4;
      else if (obj.tipo === 1) puntaje += 2;
      else if (obj.tipo === 2) puntaje += 5;
      else if (obj.tipo === 3) puntaje += 6;
      else personajeSeleccionado.recibirDaño();

      objetos.splice(i, 1);
    } else if (obj.y > height + 50) {
      objetos.splice(i, 1);
    }
  }

  personajeSeleccionado.actualizar();

  // HUD
  fill(255);
  textSize(18);
  textAlign(RIGHT, TOP);
  text("Tiempo: " + tiempoRestante, width - 20, 20);

  textAlign(LEFT, TOP);
  text("Vidas: " + personajeSeleccionado.vidas, 20, 20);
  text("Puntaje: " + puntaje, 20, 45);
  text("Movimientos: " + totalMovimientos, 20, 70);

  textAlign(CENTER, CENTER);

  if (personajeSeleccionado.vidas <= 0) {
    finalizarPartida(false);
    return;
  }
}

function pantallaFinalGano() {
  input.hide();
  background(0);
  imageMode(CORNER);
  image(imgGanasteTiempo, 0, 0, width, height);
  imageMode(CENTER);

  fill(255);
  textSize(30);
  text("¡GANASTE!", width / 2, 30);

  textSize(20);
  text(
    nombreJugador + " hizo " + puntaje + " pts (" + totalMovimientos + " movs)",
    width / 2,
    height / 2 + 120
  );

  fill(255, 180, 50);
  rect(width / 2 - 80, height - 100, 160, 40, 10);
  fill(0);
  text("Ver Ranking", width / 2, height - 80);

  botonReiniciar();
}

function pantallaFinalPerdio() {
  input.hide();
  background(0);
  image(imgPerdiste, width / 2, height / 2, width, height);

  fill(255);
  textSize(30);
  text("PERDISTE", width / 2, 40);

  textSize(20);
  text(
    nombreJugador + " hizo " + puntaje + " pts (" + totalMovimientos + " movs)",
    width / 2,
    height / 2 + 120
  );

  fill(255, 180, 50);
  rect(width / 2 - 80, height - 100, 160, 40, 10);
  fill(0);
  text("Ver Ranking", width / 2, height - 80);

  botonReiniciar();
}

function pantallaCreditos() {
  input.hide();
  image(imgCreditos, width / 2, height / 2, width, height);
  botonReiniciar();
}

function botonReiniciar() {
  fill(40, 90, 180);
  rect(width / 2 - 80, height / 2 + 120, 160, 50, 10);
  fill(255);
  textSize(20);
  text("REINICIAR", width / 2, height / 2 + 145);
}

function limpiarFormulario() {
  if (input) input.value("");
}

// ---------------------
// CLASES
// ---------------------
class Capybara {
  constructor(tipo) {
    this.tipo = tipo;
    this.x = width / 2;
    this.y = height - 80;
    this.ancho = 100;
    this.alto = 100;
    this.estado = "normal";
    this.tiempoDaño = 0;
    this.vidas = 3;
    this.img = [capy1, capy2, capy3, capy4][tipo - 1];
  }

  actualizar() {
    this.mover();
    this.verificarEstados();
    this.dibujar();
  }

  mover() {
    const xAnterior = this.x;
    if (mouseX > this.x + 4) this.x += 4;
    else if (mouseX < this.x - 4) this.x -= 4;
    this.x = constrain(this.x, this.ancho / 2, width - this.ancho / 2);

    const desplazado = abs(this.x - xAnterior);
    if (desplazado > 0) {
      acumuladorDistancia += desplazado;
      // Suma 1 movimiento total cada 25 px recorridos
      if (acumuladorDistancia >= 25) {
        const pasos = floor(acumuladorDistancia / 25);
        movimientos(pasos);
        acumuladorDistancia -= pasos * 25;
      }
    }
  }

  recibirDaño() {
    if (this.estado !== "dañado") {
      this.estado = "dañado";
      this.vidas--;
      this.tiempoDaño = 30;
    }
  }

  verificarEstados() {
    if (this.estado === "dañado") {
      this.tiempoDaño--;
      if (this.tiempoDaño <= 0) this.estado = "normal";
    }
  }

  dibujar() {
    push();
    translate(this.x, this.y);
    if (mouseX < this.x) scale(-1, 1);
    if (this.estado === "dañado") tint(255, 100, 100);
    image(this.img, 0, 0, this.ancho, this.alto);
    pop();
  }
}

class Objeto {
  constructor(tipo) {
    this.tipo = tipo;
    this.x = random(50, width - 50);
    this.y = -50;
    this.vel = random(2, 4);
    this.tamaño = 50;

    let imgs = [imgFruta, imgAgua, imgHoja, imgRama, imgBotella, imgLata, imgPapel];
    this.img = imgs[tipo];
  }

  mover() {
    this.y += this.vel;
  }

  dibujar() {
    image(this.img, this.x, this.y, this.tamaño, this.tamaño);
  }

  colisiona(capy) {
    return dist(this.x, this.y, capy.x, capy.y) < (this.tamaño / 2 + capy.ancho / 2 - 20);
  }
}

// ---------------------
// GUARDADO Y RANKING
// ---------------------
function finalizarPartida(gano) {
  cronometroActivo = false;
  estado = gano ? "finalGano" : "finalPerdio";

  if (yaGuardo || guardandoPuntaje) return;

  const nombreLimpio = (nombreJugador || input.value() || "").trim();
  if (!nombreLimpio) {
    console.warn("No se guardó el puntaje: el nombre está vacío.");
    return;
  }

  nombreJugador = nombreLimpio;
  guardandoPuntaje = true;
  guardarPuntaje();
}

function guardarPuntaje() {
  if (yaGuardo) {
    guardandoPuntaje = false;
    return;
  }

  const nombre = (nombreJugador || "").trim();
  if (!nombre) {
    guardandoPuntaje = false;
    return;
  }

  fetch("control.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body:
      "a=guardar&nombre=" +
      encodeURIComponent(nombre) +
      "&puntaje=" +
      encodeURIComponent(puntaje) +
      "&movimientos=" +
      encodeURIComponent(totalMovimientos)
  })
    .then(async (response) => {
      const texto = await response.text();
      if (!response.ok) {
        throw new Error("HTTP " + response.status + ": " + texto);
      }
      return texto;
    })
    .then((datos) => {
      console.log("Respuesta de PHP:", datos);
      yaGuardo = true;
    })
    .catch((error) => {
      console.error("Error al guardar el puntaje:", error);
      yaGuardo = false;
    })
    .finally(() => {
      guardandoPuntaje = false;
    });
}

function cargarRanking() {
  fetch("control.php?a=ranking")
    .then(async (response) => {
      const rawText = await response.text();

      if (!response.ok) {
        throw new Error("Error HTTP " + response.status + ": " + rawText);
      }

      try {
        return JSON.parse(rawText);
      } catch (parseError) {
        const inicioArray = rawText.indexOf("[");
        const finArray = rawText.lastIndexOf("]");
        if (inicioArray !== -1 && finArray !== -1 && finArray > inicioArray) {
          const posibleJson = rawText.slice(inicioArray, finArray + 1);
          console.warn("PHP devolvió texto extra antes del JSON:", rawText);
          return JSON.parse(posibleJson);
        }
        throw new Error("Respuesta no es JSON válido: " + rawText);
      }
    })
    .then((datos) => {
      ranking = Array.isArray(datos) ? datos : [];
      ranking.sort((a, b) => Number(b.puntaje) - Number(a.puntaje));
      mostrarTablaRanking();
    })
    .catch((error) => {
      console.error("Error al cargar ranking:", error);
      ranking = [];
      mostrarTablaRanking();
    });
}




function irARanking() {
  cargarRanking();
  document.getElementById("rankingContainer").style.display = "flex";
}





function cerrarRanking() {
  document.getElementById("rankingContainer").style.display = "none";
}


function mostrarTablaRanking() {
  let div = document.getElementById("contenidoRanking");
  if (!div) return;

  let rankingGeneral = [...ranking];
  rankingGeneral.sort((a, b) => Number(b.puntaje) - Number(a.puntaje));
  let top3 = rankingGeneral.slice(0, 3);

  let html = `
    <button class="cerrarModal" onclick="cerrarRanking()">X</button>

    <h2>🏆 TOP 3 MEJORES JUGADORES</h2>

    <table border="1" style="width:100%; text-align:center; border-collapse:collapse;">
      <tr>
        <th>Posición</th>
        <th>Nombre</th>
        <th>Puntaje</th>
        <th>Movimientos</th>
      </tr>
  `;

  top3.forEach((jugador, i) => {
    let medalla = "";
    if (i === 0) medalla = "🥇";
    else if (i === 1) medalla = "🥈";
    else if (i === 2) medalla = "🥉";

    html += `
      <tr>
        <td>${medalla} ${i + 1}</td>
        <td>${jugador.nombre}</td>
        <td>${jugador.puntaje}</td>
        <td>${jugador.movimientos ?? 0}</td>
      </tr>
    `;
  });

  html += `
    </table>

    <h2>📋 Ranking General</h2>

    <table border="1" style="width:100%; text-align:center; border-collapse:collapse;">
      <tr>
        <th>#</th>
        <th>Nombre</th>
        <th>Puntaje</th>
        <th>Movimientos</th>
      </tr>
  `;

  rankingGeneral.forEach((jugador, i) => {
    html += `
      <tr>
        <td>${i + 1}</td>
        <td>${jugador.nombre}</td>
        <td>${jugador.puntaje}</td>
        <td>${jugador.movimientos ?? 0}</td>
      </tr>
    `;
  });

  html += `
    </table>

    <button class="botonVolverRanking" onclick="cerrarRanking()">
      VOLVER
    </button>

    <img src="img/capy-tabla.png" alt="Capybara de la tabla" class="capy-tabla-anim">
  `;

  div.innerHTML = html;
}




// ---------------------
// MOUSE PRESSED
// ---------------------
function mousePressed() {
  if (estado === "nombre") {
    if (
      mouseX > width / 2 - 70 &&
      mouseX < width / 2 + 70 &&
      mouseY > height / 2 + 100 &&
      mouseY < height / 2 + 145
    ) {
      let nombre = input.value().trim();
      if (nombre.length > 0) {
        nombreJugador = nombre;
        input.hide();
        estado = "titulo";
      } else {
        console.log("Ingresar nombre");
      }
    }
    return;
  }

  if (["titulo", "historia1", "historia2", "historia3", "reglas"].includes(estado)) {
    let d = dist(mouseX, mouseY, width - 60, height - 60);
    if (d < 50) {
      if (estado === "titulo") estado = "historia1";
      else if (estado === "historia1") estado = "historia2";
      else if (estado === "historia2") estado = "historia3";
      else if (estado === "historia3") estado = "reglas";
      else if (estado === "reglas") estado = "inicio";
    }
    return;
  }

  if (estado === "inicio") {
    if (
      mouseX > width / 2 - 80 &&
      mouseX < width / 2 + 80 &&
      mouseY > height / 2 + 50 &&
      mouseY < height / 2 + 100
    ) {
      input.hide();
      estado = "seleccion";
      return;
    }

    if (
      mouseX > width / 2 - 80 &&
      mouseX < width / 2 + 80 &&
      mouseY > height / 2 + 100 &&
      mouseY < height / 2 + 150
    ) {
      estado = "creditos";
      return;
    }
  }

  if (estado === "seleccion") {
    personajeSeleccionado = null;

    if (dist(mouseX, mouseY, width * 0.2, height / 2) < 50) personajeSeleccionado = new Capybara(1);
    else if (dist(mouseX, mouseY, width * 0.4, height / 2) < 50) personajeSeleccionado = new Capybara(2);
    else if (dist(mouseX, mouseY, width * 0.6, height / 2) < 50) personajeSeleccionado = new Capybara(3);
    else if (dist(mouseX, mouseY, width * 0.8, height / 2) < 50) personajeSeleccionado = new Capybara(4);

    if (personajeSeleccionado) {
      reiniciarVariablesPartida();
      cronometroActivo = true;
      estado = "juego";
    }
  }

  if (estado === "finalGano" || estado === "finalPerdio") {
    if (
      mouseX > width / 2 - 80 &&
      mouseX < width / 2 + 80 &&
      mouseY > height - 100 &&
      mouseY < height - 60
    ) {
      irARanking();
      return;
    }

    if (
      mouseX > width / 2 - 80 &&
      mouseX < width / 2 + 80 &&
      mouseY > height / 2 + 120 &&
      mouseY < height / 2 + 170
    ) {
      reiniciarTodoAlInicio();
      return;
    }
  }

  if (estado === "creditos") {
    if (
      mouseX > width / 2 - 80 &&
      mouseX < width / 2 + 80 &&
      mouseY > height / 2 + 120 &&
      mouseY < height / 2 + 170
    ) {
      reiniciarTodoAlInicio();
      return;
    }
  }
}

function filtrarRanking(rankingOriginal) {
  let ganadores = rankingOriginal.filter((r) => Number(r.puntaje) >= 100);
  return ganadores.slice(-5);
}
