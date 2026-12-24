// Activá esta opción para probar todas las puertas sin depender de la fecha.
const MODO_PRUEBA = false;

// Editá estos objetos para personalizar cada día del calendario.
const MENSAJES = [
  { dia: 1, titulo: "HOLA!!!", mensaje: "Te hice este calendario para que contemos juntos los dias hasta navidad, lo hice pensando en vos, con amor, y en tiempo record ♡ Te pongo está canción para que sepas que, si no te lo he dicho ya, soy tuyo, y lo seré hasta que las estrellas caigan del cielo", emoji: "✨" },
  { dia: 2, titulo: "Un mimo para vos", mensaje: "hace poco te conozco, y ya no me reconozco, anhelo conocerte, regalarte mi presente, darte mi tiempo, mi espacio, y acercarme despacio.Quisiera saber de tus días, de tus penas y alegrías, conocer lo que te asombra, lo que escondés en las sombras. ", emoji: ":3" },
  { dia: 3, titulo: "jejeje", mensaje: "Encontrá en la sopa, una de las 3 cosas que amo de vos", emoji: "💌" },
  { dia: 4, titulo: "Un acertijo para vos", mensaje: "Respondé este acertijo para seguir:", emoji: "💌" },
  { dia: 5, titulo: "¿Dónde está Pompompurin?", mensaje: "Adiviná dónde está en cada ronda. Si acertás tres veces seguidas, te lo llevás.", emoji: "🥤" },
  { dia: 6, titulo: "Rasca y gana", mensaje: "Comprale un ticket al gatito babeando y descubrí si te llevás a Pompompurin.", emoji: "🐱" },
  { dia: 7, titulo: "Galleta de la fortuna", mensaje: "Rompé la galleta una vez por día para descubrir una frase.", emoji: "🥠" },
  { dia: 8, titulo: "Un sobre para vos", mensaje: "Ingresá la contraseña para abrirlo.", emoji: "💌" },
  { dia: 9, titulo: "Adiviná la palabra", mensaje: "Una palabra de cinco letras te espera.", emoji: "💭" },
  { dia: 10, titulo: "Una bola 8 magica!", mensaje: "", emoji: "🎱" },
  { dia: 11, titulo: "Tu canción", mensaje: "Mandame una canción que te guste, para que cada q la escuche, me recuerde a vos", emoji: "🎶" },
  { dia: 12, titulo: "Pequeñas cosas", mensaje: "A veces la felicidad\nno llega haciendo ruido,\nse esconde en una canción,\nen una tarde o un suspiro.\n\nEn las cosas más pequeñas,\nen aquello que olvidamos,\nhay momentos que, sin saberlo,\nson tesoros que encontramos.", emoji: "💗" },
  { dia: 13, titulo: "para hoy, un chiste", mensaje: "¿Qué pasa cuando Papá Noel pierde un reno?", emoji: "🎅" },
  { dia: 14, titulo: "hoy te quiero escuchar a vos, contame un dato curioso tuyo:", mensaje: "mandame un dato curioso tuyo por whatsapp", emoji: "💭" },
  { dia: 15, titulo: "a romper los huevos", mensaje: "tocalo hasta romperlo", emoji: "🥚" },
  { dia: 16, titulo: "Diciembre", mensaje: "Diciembre llega despacito,\ncon estrellas de papel,\ncon recuerdos en los bolsillos\ny mil sueños por hacer.\n\nQue el tiempo no se lleve\nlas cosas que hacen bien,\nque siempre quede un poquito\nde magia para creer.", emoji: "📝" },
  { dia: 17, titulo: "Haceme un dibujito ❤️", mensaje: "" },
  { dia: 18, titulo: "¿Querés un cumplido?", mensaje: "" },
  { dia: 19, titulo: "Detector de mentiras", mensaje: "Escribí una frase y el detector dirá que sí o que no.", emoji: "🕊️" },
  { dia: 20, titulo: "Tragamonedas", mensaje: "Probá tu suerte en la máquina.", emoji: "🎰" },
  { dia: 21, titulo: "Un deseo para vos", mensaje: "Ojalá encuentres calma\nen los días de tormenta,\nuna luz entre las sombras\ny una sonrisa inesperada.\n\nQue nunca te falten motivos\npara volver a comenzar,\ny que incluso en los días grises\nencuentres algo que amar.", emoji: "☀️" },
  { dia: 22, titulo: "Memotest", mensaje: "Encontrá las parejas antes de que se termine el tiempo.", emoji: "🎀" },
  { dia: 23, titulo: "Ya casi", mensaje: "Mañana llega un día especial, hasta entonces solo quiero desearte lo mejor, te amo", emoji: "💫" },
  { dia: 24, titulo: "Feliz Navidad", mensaje: "24 días, pequeñas sorpresas, palabras bonitas y algunos momentos que espero que te hayan sacado una sonrisa.\n\nQuizás no todos los días sean buenos, ni todas las navidades perfectas. Pero siempre hay algo bonito esperando para vos.\n\nGracias por llegar hasta aqui. Espero que te haya gustado, y que el proximo año podamos vernos y pasar lindos momentos juntos.\n\nFeliz Navidad. ♡" },
];

const FRASES_GALLETA = [
  "Las mejores historias comienzan sin que nos demos cuenta.",
  "Quizás hoy sea un buen día para dejarse sorprender.",
  "Hay casualidades que dan ganas de repetir.",
  "No todos los caminos necesitan un destino.",
  "A veces, una sonrisa alcanza para mejorar el día.",
  "Lo inesperado también puede ser extraordinario.",
  "Hay personas que hacen que el tiempo pase diferente.",
  "Nunca sabés qué puede surgir de una simple conversación.",
  "Algunas cosas bonitas merecen hacerse esperar.",
  "Quizás todavía no lo sepas, pero alguien disfruta coincidir con vos.",
];
const REGALOS_TRAGAMONEDAS = [
  { emoji: "💋", titulo: "Unos buenos besos" },
  { emoji: "🫂", titulo: "Un largo abrazo" },
  { emoji: "📸", titulo: "Una foto juntos" },
  { emoji: "🌹", titulo: "Una cita" },
  { emoji: "🌙", titulo: "Una noche juntos" },
  { emoji: "🎬", titulo: "Vemos una peli juntos" },
  { emoji: "🎮", titulo: "Un robloxito" },
];
const SIMBOLOS_TRAGAMONEDAS = ["🍒", "🍀", "🔔", "⭐", "💎", "🌙"];
const PROBABILIDAD_PREMIO_TRAGAMONEDAS = 0.05;
const VERSION_ESTADO_TRAGAMONEDAS = 2;
const SIMBOLOS_MEMOTEST = [
  "🎄", "⭐", "🎁", "❄️", "🦌", "🔔", "🕯️", "🧦",
  "🍪", "☃️", "🎀", "🛷", "🧸", "✨", "🎅", "🤶",
  "🧤", "🍭", "🦉", "🧝", "🌟", "🍬", "🌲", "🥁",
];
const TAMANO_MEMOTEST = 5;
const TOTAL_PAREJAS_MEMOTEST = (TAMANO_MEMOTEST ** 2 - 1) / 2;
const TIEMPO_LIMITE_MEMOTEST = 90;
const PALABRA_AHORCADO = "VIAJE";
const LETRAS_AHORCADO = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
const MAX_ERRORES_AHORCADO = 6;
const CUMPLIDOS_DIA_18 = [
  "Eres la más hermosa que conozco",
  "Esa sonrisa tuya me hipnotiza",
  "Alegras mis dias con tu humor",
  "Siempre tan brillantes, resaltas en todos lados",
  "Con esos ojazos tuyos, me tenés embobado",
  "Sos tan hermosa, que no me creo q me hayas elegido a mi",
  "Tenés una manera de ser que vale la pena descubrir.",
  "Hay algo en tu sonrisa que hace difícil no devolverla.",
  "Sos tan especial, que me pone nervioso cada cosa linda q me decís",
  "No me imagino estando con otra chica que no seas vos en el futuro",
];
const RESPUESTAS_BOLA_8 = [
  "Definitivamente, pero no te apresures.",
  "Las estrellas parecen estar de acuerdo.",
  "No cuentes con ello... todavía.",
  "Hay una alta probabilidad de que suceda.",
  "El destino tiene algunas sorpresas preparadas.",
  "Preguntá de nuevo cuando tengas más coraje.",
  "Mi intuición dice que sí.",
  "Puede que alguien esté pensando lo mismo.",
  "Las señales apuntan hacia una linda coincidencia.",
  "La respuesta está más cerca de lo que imaginás.",
];

const ICONOS = [
  "snowflake", "tree", "cookie", "bow", "stocking", "star", "sleigh", "garland",
];
const CLAVE_LOCAL = "calendario-adviento-dias-abiertos";
const CLAVE_COMENTARIOS = "calendario-adviento-comentarios";
const CLAVE_CUBILETE = "calendario-adviento-cubilete-dia-5";
const CLAVE_RASCA_DIA_6 = "calendario-adviento-rasca-dia-6";
const CLAVE_GALLETA = "calendario-adviento-galleta-fortuna";
const CLAVE_SOBRE = "calendario-adviento-sobre-dia-8";
const CLAVE_HUEVO = "calendario-adviento-huevo-dia-15";
const CLAVE_CUMPLIDOS_DIA_18 = "calendario-adviento-cumplidos-dia-18";
const CLAVE_TRAGAMONEDAS = "calendario-adviento-tragamonedas-dia-20";
const CLAVE_POMPOM = "calendario-adviento-pompompurins-encontrados";
const TOTAL_POMPOM = 3;
const TOQUES_HUEVO = 200;
const SIMBOLOS_RASCA = ["🍒", "🍓", "⭐", "🍀", "💎"];
const SIMBOLOS_RASCA_CON_POMPOM = [...SIMBOLOS_RASCA, "pompom"];
const calendario = document.querySelector("#calendar-grid");
const aviso = document.querySelector("#status-message");
const contadorPompom = document.querySelector("#pompom-count");
const modal = document.querySelector("#message-modal");
const cerrarModal = document.querySelector("#modal-close");
const modalDia = document.querySelector("#modal-day");
const modalTitulo = document.querySelector("#modal-title");
const modalMensaje = document.querySelector("#modal-message");
const modalEmoji = document.querySelector("#modal-emoji");
const modalImagen = document.querySelector("#modal-image");
const experienciaFinal = document.querySelector("#day-twenty-four-final");
const arbolFinal = document.querySelector("#final-tree");
const regaloFinalEtapa = document.querySelector("#final-gift-stage");
const regaloFinalBoton = document.querySelector("#final-gift");
const regaloFinalContenido = document.querySelector("#final-gift-content");
const regaloFinalCancion = document.querySelector("#final-gift-song");
const burbujaCancionFinal = document.querySelector("#final-speech-bubble");
const formularioComentario = document.querySelector("#comment-form");
const entradaComentario = document.querySelector("#comment-input");
const botonGuardarComentario = document.querySelector("#comment-submit");
const formularioDetectorMentiras = document.querySelector("#day-nineteen-detector");
const entradaDetectorMentiras = document.querySelector("#lie-detector-input");
const respuestaDetectorMentiras = document.querySelector("#lie-detector-result");
const bolaOchoContenedor = document.querySelector("#day-ten-magic-ball");
const formularioBolaOcho = document.querySelector("#magic-eight-ball-form");
const entradaBolaOcho = document.querySelector("#magic-eight-ball-input");
const respuestaBolaOcho = document.querySelector("#magic-eight-ball-answer");
const acertijoContenedor = document.querySelector("#day-four-riddle");
const formularioAcertijo = document.querySelector("#riddle-form");
const entradaAcertijo = document.querySelector("#riddle-answer");
const estadoAcertijo = document.querySelector("#riddle-feedback");
const botonResponderAcertijo = document.querySelector("#riddle-submit");
const cubileteContenedor = document.querySelector("#day-five-shell-game");
const tableroCubilete = document.querySelector("#shell-cups");
const vasosCubilete = [...document.querySelectorAll(".shell-cup")];
const botonIniciarCubilete = document.querySelector("#shell-start");
const estadoCubilete = document.querySelector("#shell-status");
const MEZCLAS_POR_RONDA_CUBILETE = [4, 6, 9];
const DURACION_MEZCLA_CUBILETE = [390, 290, 220];
const PAUSA_MEZCLA_CUBILETE = [130, 90, 60];
const rascaContenedor = document.querySelector("#day-six-scratch");
const botonComprarRasca = document.querySelector("#scratch-buy");
const boletoRasca = document.querySelector("#scratch-ticket");
const botonesCorazones = [...document.querySelectorAll(".scratch-heart")];
const estadoRasca = document.querySelector("#scratch-status");
const premioRasca = document.querySelector("#scratch-prize");
const imagenPremioRasca = document.querySelector("#scratch-prize-image");
const galletaContenedor = document.querySelector("#day-seven-fortune");
const botonGalleta = document.querySelector("#fortune-cookie");
const cuentaGalleta = document.querySelector("#fortune-count");
const fraseGalleta = document.querySelector("#fortune-message");
const feedbackGalleta = document.querySelector("#fortune-status");
const sobreContenedor = document.querySelector("#day-eight-envelope");
const formularioSobre = document.querySelector("#envelope-form");
const entradaContrasena = document.querySelector("#envelope-password");
const feedbackSobre = document.querySelector("#envelope-feedback");
const seccionSobreAbierto = document.querySelector("#envelope-opened");
const dibujoSobre = document.querySelector("#envelope-art");
const imagenSobrePremio = document.querySelector("#envelope-prize-image");
const ahorcadoContenedor = document.querySelector("#day-nine-hangman");
const tableroAhorcado = document.querySelector("#hangman-letters");
const palabraAhorcado = document.querySelector("#hangman-word");
const estadoAhorcado = document.querySelector("#hangman-status");
const fraseAhorcado = document.querySelector("#hangman-reward");
const botonReiniciarAhorcado = document.querySelector("#hangman-restart");
const partesAhorcado = [...document.querySelectorAll(".hangman-part")];
const huevoContenedor = document.querySelector("#day-fifteen-egg");
const botonHuevo = document.querySelector("#egg-button");
const huevoEntero = document.querySelector(".egg-whole");
const feedbackHuevo = document.querySelector("#egg-feedback");
const imagenPremioHuevo = document.querySelector("#egg-prize-image");
const dibujoContenedor = document.querySelector("#day-seventeen-drawing");
const lienzoDibujo = document.querySelector("#drawing-canvas");
const contextoDibujo = lienzoDibujo.getContext("2d");
const botonesColorDibujo = [...document.querySelectorAll(".drawing-color")];
const botonBorrarDibujo = document.querySelector("#drawing-clear");
const botonDescargarDibujo = document.querySelector("#drawing-download");
const estadoDibujo = document.querySelector("#drawing-status");
const cumplidosContenedor = document.querySelector("#day-eighteen-compliments");
const botonPedirCumplido = document.querySelector("#compliment-button");
const listaCumplidos = document.querySelector("#compliment-list");
const fuegoCumplidos = document.querySelector("#compliment-fire");
const estadoCumplidos = document.querySelector("#compliment-status");
const chisteContenedor = document.querySelector("#day-thirteen-joke");
const botonNoSe = document.querySelector("#joke-reveal-button");
const respuestaChiste = document.querySelector("#joke-answer");
const memotestContenedor = document.querySelector("#day-twenty-two-memotest");
const tableroMemotest = document.querySelector("#memotest-board");
const tiempoMemotest = document.querySelector("#memotest-timer");
const estadoMemotest = document.querySelector("#memotest-status");
const botonReiniciarMemotest = document.querySelector("#memotest-restart");
const tragamonedasContenedor = document.querySelector("#day-twenty-slot-machine");
const tragamonedas = document.querySelector("#slot-machine");
const rodillosTragamonedas = [...document.querySelectorAll(".slot-reel")];
const botonGirarTragamonedas = document.querySelector("#slot-spin");
const cuentaRegalosTragamonedas = document.querySelector("#slot-gift-count");
const resultadoTragamonedas = document.querySelector("#slot-result");
const emojiRegaloTragamonedas = document.querySelector("#slot-prize-emoji");
const tituloRegaloTragamonedas = document.querySelector("#slot-prize-title");
const reproductorCancion = document.querySelector("#song-player");
const botonCancion = document.querySelector("#song-play-button");
const iconoCancion = document.querySelector("#song-play-icon");
const audioRegalo = document.querySelector("#first-gift-song");
const sopaContenedor = document.querySelector("#word-search");
const sopaTablero = document.querySelector("#letter-grid");
const sopaEstado = document.querySelector("#word-search-status");
const listaPalabras = document.querySelector("#word-search-words");
const lluviaCorazones = document.querySelector("#heart-celebration");
const TAMANO_SOPA = 10;
const PALABRAS_SOPA = ["HERMOSA", "GRACIOSA", "TIERNA"];
const FRASES_SOPA = {
  HERMOSA: "Hermosa: porque no puedo parar de admirar tu belleza todos los días.",
  TIERNA: "Tierna: porque la forma en que me tratas me enamora cada día más.",
  GRACIOSA: "Graciosa: porque tu forma de ser me saca al menos una risa todos los días.",
};
const UBICACIONES_SOPA = [
  { palabra: "HERMOSA", fila: 0, columna: 1, cambioFila: 0, cambioColumna: 1 },
  { palabra: "GRACIOSA", fila: 1, columna: 0, cambioFila: 1, cambioColumna: 0 },
  { palabra: "TIERNA", fila: 1, columna: 9, cambioFila: 1, cambioColumna: -1 },
];

function cargarEstadoGalleta() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_GALLETA) || "null");
    if (
      !guardado
      || !Number.isInteger(guardado.frasesReveladas)
      || guardado.frasesReveladas < 0
      || guardado.frasesReveladas > FRASES_GALLETA.length
      || (guardado.ultimaFecha !== null && !/^\d{4}-\d{2}-\d{2}$/.test(guardado.ultimaFecha))
    ) {
      return { frasesReveladas: 0, ultimaFecha: null };
    }
    return guardado;
  } catch (error) {
    console.warn("No se pudo leer el progreso de la galleta de la fortuna.", error);
    return { frasesReveladas: 0, ultimaFecha: null };
  }
}

function fechaLocal(fecha = new Date()) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
}

function cargarPompompurinsEncontrados() {
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE_POMPOM) || "[]");
    return Array.isArray(guardados)
      ? [...new Set(guardados.filter((id) => typeof id === "string" && id.length > 0))]
        .slice(0, TOTAL_POMPOM)
      : [];
  } catch (error) {
    console.warn("No se pudo leer el contador de Pompompurins.", error);
    return [];
  }
}

function cargarSobreAbierto() {
  try {
    return localStorage.getItem(CLAVE_SOBRE) === "true";
  } catch (error) {
    console.warn("No se pudo leer el estado del sobre del día 8.", error);
    return false;
  }
}

function cargarToquesHuevo() {
  try {
    const guardados = Number(localStorage.getItem(CLAVE_HUEVO) || 0);
    return Number.isInteger(guardados)
      ? Math.min(Math.max(guardados, 0), TOQUES_HUEVO)
      : 0;
  } catch (error) {
    console.warn("No se pudo leer el progreso del huevo del día 15.", error);
    return 0;
  }
}

function cargarEstadoTragamonedas() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_TRAGAMONEDAS) || "null");
    const indiceValido = (indice) => Number.isInteger(indice)
      && indice >= 0
      && indice < REGALOS_TRAGAMONEDAS.length;
    if (!guardado || !Number.isSafeInteger(guardado.cantidad) || guardado.cantidad < 0) {
      return estadoTragamonedasInicial();
    }
    if (guardado.version !== VERSION_ESTADO_TRAGAMONEDAS) {
      return { ...estadoTragamonedasInicial(), cantidad: guardado.cantidad };
    }

    const ganoUltimoGiro = typeof guardado.ganoUltimoGiro === "boolean"
      ? guardado.ganoUltimoGiro
      : indiceValido(guardado.indice)
        ? true
        : null;
    if (ganoUltimoGiro && (!indiceValido(guardado.indice) || guardado.cantidad === 0)) {
      return { ...estadoTragamonedasInicial(), cantidad: guardado.cantidad };
    }

    const regalo = ganoUltimoGiro ? REGALOS_TRAGAMONEDAS[guardado.indice] : null;
    const simbolosValidos = Array.isArray(guardado.simbolos)
      && guardado.simbolos.length === 3
      && guardado.simbolos.every((simbolo) => SIMBOLOS_TRAGAMONEDAS.includes(simbolo)
        || REGALOS_TRAGAMONEDAS.some((item) => item.emoji === simbolo))
      && (ganoUltimoGiro !== false || new Set(guardado.simbolos).size > 1);
    return {
      version: VERSION_ESTADO_TRAGAMONEDAS,
      cantidad: guardado.cantidad,
      indice: ganoUltimoGiro ? guardado.indice : null,
      ganoUltimoGiro,
      simbolos: simbolosValidos
        ? guardado.simbolos
        : regalo
          ? Array(3).fill(regalo.emoji)
          : ganoUltimoGiro === false
            ? SIMBOLOS_TRAGAMONEDAS.slice(0, 3)
            : ["🎁", "🎁", "🎁"],
    };
  } catch (error) {
    console.warn("No se pudo leer el estado de la tragamonedas del día 20.", error);
    return estadoTragamonedasInicial();
  }
}

function estadoTragamonedasInicial() {
  return {
    version: VERSION_ESTADO_TRAGAMONEDAS,
    cantidad: 0,
    indice: null,
    ganoUltimoGiro: null,
    simbolos: ["🎁", "🎁", "🎁"],
  };
}

function cargarDiasAbiertos() {
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE_LOCAL) || "[]");
    return Array.isArray(guardados)
      ? guardados.filter((dia) => Number.isInteger(dia) && dia >= 1 && dia <= 24)
      : [];
  } catch (error) {
    console.warn("No se pudo leer el estado del calendario guardado.", error);
    return [];
  }
}

function cargarEstadoCumplidosDia18() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_CUMPLIDOS_DIA_18) || "null");
    const indices = Array.isArray(guardado?.indices)
      ? [...new Set(guardado.indices.filter(
        (indice) => Number.isInteger(indice) && indice >= 0 && indice < CUMPLIDOS_DIA_18.length,
      ))].slice(0, CUMPLIDOS_DIA_18.length)
      : [];
    return {
      indices,
      quemado: guardado?.quemado === true || indices.length === CUMPLIDOS_DIA_18.length,
    };
  } catch (error) {
    console.warn("No se pudo leer el estado del regalo del día 18.", error);
    return { indices: [], quemado: false };
  }
}

let diasAbiertos = cargarDiasAbiertos();
let estadoGalleta = cargarEstadoGalleta();
let sobreAbierto = cargarSobreAbierto();
let toquesHuevo = cargarToquesHuevo();
let puedeGuardarProgresoHuevo = true;
let estadoCumplidosDia18 = cargarEstadoCumplidosDia18();
let estadoTragamonedas = cargarEstadoTragamonedas();
let pompomEncontrados = cargarPompompurinsEncontrados();
const letrasElegidasAhorcado = new Set();

function cargarComentarios() {
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE_COMENTARIOS) || "{}");
    if (!guardados || typeof guardados !== "object" || Array.isArray(guardados)) return {};

    return Object.fromEntries(
      Object.entries(guardados)
        .filter(([dia, texto]) => {
          const numeroDia = Number(dia);
          return Number.isInteger(numeroDia)
            && numeroDia >= 1
            && numeroDia <= 24
            && typeof texto === "string"
            && texto.trim().length > 0;
        })
        .map(([dia, texto]) => [Number(dia), texto.slice(0, 280)]),
    );
  } catch (error) {
    console.warn("No se pudieron leer los comentarios guardados.", error);
    return {};
  }
}

let comentarios = cargarComentarios();
function cargarEstadoCubilete() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_CUBILETE) || "null");
    const idValido = (id) => Number.isInteger(id) && id >= 0 && id < vasosCubilete.length;
    const ordenValido = Array.isArray(guardado?.orden)
      && guardado.orden.length === vasosCubilete.length
      && new Set(guardado.orden).size === vasosCubilete.length
      && guardado.orden.every(idValido);
    const rondasGanadasValidas = Number.isInteger(guardado?.rondasGanadas)
      && guardado.rondasGanadas >= 0
      && guardado.rondasGanadas <= MEZCLAS_POR_RONDA_CUBILETE.length;
    return guardado?.completado === true
      && idValido(guardado.objetivo)
      && idValido(guardado.elegido)
      && ordenValido
      && rondasGanadasValidas
      && (guardado.rondasGanadas === MEZCLAS_POR_RONDA_CUBILETE.length
        ? guardado.objetivo === guardado.elegido
        : guardado.objetivo !== guardado.elegido)
      ? guardado
      : null;
  } catch (error) {
    console.warn("No se pudo leer el estado del cubilete del día 5.", error);
    return null;
  }
}

function cargarRascaDiario() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_RASCA_DIA_6) || "null");
    const simboloValido = (simbolo) => simbolo === "pompom" || SIMBOLOS_RASCA.includes(simbolo);
    if (
      guardado?.fecha !== fechaLocal()
      || guardado.comprado !== true
      || !Array.isArray(guardado.simbolos)
      || guardado.simbolos.length !== botonesCorazones.length
      || !guardado.simbolos.every(simboloValido)
      || !Array.isArray(guardado.rascados)
      || !guardado.rascados.every((indice) => (
        Number.isInteger(indice) && indice >= 0 && indice < botonesCorazones.length
      ))
    ) {
      return null;
    }
    return {
      ...guardado,
      rascados: [...new Set(guardado.rascados)],
    };
  } catch (error) {
    console.warn("No se pudo leer el ticket diario del rasca y gana.", error);
    return null;
  }
}

let estadoGuardadoCubilete = cargarEstadoCubilete();
let ordenVasosCubilete = [...vasosCubilete];
let objetivoCubilete = null;
let mezclandoCubilete = false;
let listoParaElegirCubilete = false;
let rondaActualCubilete = 1;
let rondasGanadasCubilete = 0;
let mezclasHechasCubilete = 0;
let temporizadorCubilete = null;
let mensajeActual = null;
const corazonesRascados = new Set();
let estadoRascaDia = cargarRascaDiario();
let dibujando = false;
let colorDibujo = "#242424";
let temporizadorCierreDia18 = null;
let temporizadorCartaFinal = null;
let temporizadorMemotest = null;
const LETRA_CANCION_FINAL = [
  [3, "Your love is like a studded leather headlock"],
  [11.5, "Your kiss, it could put creases in the rain"],
  [19.5, "You're rarer than a can of dandelion and burdock"],
  [26.5, "And those other girls are just post-mix lemonade"],
  [36.5, "Suck it and see, you never know"],
  [44, "Sit next to me before I go"],
  [52, "Jigsaw women with horror movie shoes"],
  [60, "Be cruel to me, 'cause I'm a fool for you"],
  [68.5, "I put my aching heart into a pop song"],
  [76.5, "I couldn't get the hang of poetry"],
  [84, "That's not a skirt, girl, that's a sawn-off shotgun"],
  [90, "And I can only hope you've got it aimed at me"],
  [101, "Suck it and see, you never know"],
  [109, "Sit next to me before I go"],
  [117, "Jigsaw women with horror movie shoes"],
  [125, "Be cruel to me, 'cause I'm a fool for"],
  [139, "Blue moon girls from once upon a Shangri-La"],
  [149, "How I often wonder where you are"],
  [156, "You have got that face that just says"],
  [162, "\"Baby, I was made to break your heart\", oh"],
  [172, "Suck it and see, you never know"],
  [180, "Sit next to me before I go"],
  [188, "Jigsaw women with horror movie shoes"],
  [198, "Be cruel to me, 'cause I'm a fool for you"],
];
let tiempoRestanteMemotest = TIEMPO_LIMITE_MEMOTEST;
let paresEncontradosMemotest = 0;
let primeraCartaMemotest = null;
let bloqueoMemotest = false;
let memotestTerminado = false;
let memotestGanado = false;
let ocultarCartasMemotest = null;
const palabrasEncontradas = new Set();
let inicioSeleccion = null;
let seleccionActual = [];
let arrastrando = false;
let idPunteroActivo = null;
let inicioSeleccionTeclado = null;

function guardarDiasAbiertos() {
  try {
    localStorage.setItem(CLAVE_LOCAL, JSON.stringify(diasAbiertos));
    return true;
  } catch (error) {
    console.warn("No se pudo guardar el estado del calendario.", error);
    aviso.textContent = "No se pudo guardar el estado. El navegador puede tener desactivado el almacenamiento local.";
    return false;
  }
}

function guardarEstadoCumplidosDia18() {
  try {
    localStorage.setItem(CLAVE_CUMPLIDOS_DIA_18, JSON.stringify(estadoCumplidosDia18));
    return true;
  } catch (error) {
    console.warn("No se pudo guardar el estado del regalo del día 18.", error);
    aviso.textContent = "No se pudo guardar el progreso del día 18. Revisá si el navegador permite usar almacenamiento local.";
    return false;
  }
}

function guardarComentarios() {
  try {
    localStorage.setItem(CLAVE_COMENTARIOS, JSON.stringify(comentarios));
    return true;
  } catch (error) {
    console.warn("No se pudo guardar el comentario.", error);
    aviso.textContent = "No se pudo guardar tu mensaje. Revisá si el navegador permite usar almacenamiento local.";
    return false;
  }
}

function mostrarComentarioEnPuerta(boton, dia, texto) {
  const etiquetaDia = document.createElement("span");
  etiquetaDia.className = "saved-note-day";
  etiquetaDia.textContent = `Día ${dia} · ✎`;

  const contenido = document.createElement("span");
  contenido.className = "saved-note-text";
  contenido.textContent = texto;

  boton.classList.remove("is-open", "is-locked", "is-shaking");
  boton.classList.add("has-comment");
  boton.replaceChildren(etiquetaDia, contenido);
  boton.setAttribute("aria-label", `Día ${dia}, comentario guardado: ${texto}`);
  boton.title = "Hacé clic para leer o editar tu mensaje";
}

function estaDisponible(dia, fecha = new Date()) {
  if (MODO_PRUEBA) return true;
  const mes = fecha.getMonth();
  if (mes !== 11) return false;
  return fecha.getDate() >= dia;
}

function crearTableroSopa() {
  const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const matriz = Array.from({ length: TAMANO_SOPA }, (_, fila) =>
    Array.from({ length: TAMANO_SOPA }, (_, columna) =>
      letras[(fila * 17 + columna * 11 + fila * columna * 3 + 5) % letras.length],
    ),
  );

  for (const ubicacion of UBICACIONES_SOPA) {
    [...ubicacion.palabra].forEach((letra, indice) => {
      const fila = ubicacion.fila + indice * ubicacion.cambioFila;
      const columna = ubicacion.columna + indice * ubicacion.cambioColumna;
      matriz[fila][columna] = letra;
    });
  }

  const fragmento = document.createDocumentFragment();
  matriz.forEach((fila, numeroFila) => {
    fila.forEach((letra, numeroColumna) => {
      const celda = document.createElement("button");
      celda.type = "button";
      celda.className = "letter-cell";
      celda.dataset.row = String(numeroFila);
      celda.dataset.column = String(numeroColumna);
      celda.dataset.letter = letra;
      celda.tabIndex = numeroFila === 0 && numeroColumna === 0 ? 0 : -1;
      celda.setAttribute("aria-label", `${letra}, fila ${numeroFila + 1}, columna ${numeroColumna + 1}`);
      celda.textContent = letra;
      fragmento.append(celda);
    });
  });
  sopaTablero.replaceChildren(fragmento);
}

function coordenadasDeCelda(celda) {
  return {
    fila: Number(celda.dataset.row),
    columna: Number(celda.dataset.column),
  };
}

function actualizarSeleccion(inicio, fin) {
  seleccionActual.forEach((celda) => celda.classList.remove("is-selected"));
  const cambioFila = fin.fila - inicio.fila;
  const cambioColumna = fin.columna - inicio.columna;
  if (
    cambioFila !== 0
    && cambioColumna !== 0
    && Math.abs(cambioFila) !== Math.abs(cambioColumna)
  ) {
    seleccionActual = [];
    return;
  }

  const pasos = Math.max(Math.abs(cambioFila), Math.abs(cambioColumna));
  const pasoFila = Math.sign(cambioFila);
  const pasoColumna = Math.sign(cambioColumna);
  seleccionActual = Array.from({ length: pasos + 1 }, (_, indice) =>
    sopaTablero.querySelector(
      `[data-row="${inicio.fila + indice * pasoFila}"][data-column="${inicio.columna + indice * pasoColumna}"]`,
    ),
  ).filter(Boolean);
  seleccionActual.forEach((celda) => celda.classList.add("is-selected"));
}

function limpiarSeleccion() {
  seleccionActual.forEach((celda) => celda.classList.remove("is-selected"));
  seleccionActual = [];
}

function celebrarSopa() {
  sopaContenedor.classList.add("is-complete");
  formularioComentario.hidden = false;

  const corazones = ["♥", "❤", "💗", "💖", "💕"];
  const fragmento = document.createDocumentFragment();
  for (let indice = 0; indice < 32; indice += 1) {
    const corazon = document.createElement("span");
    corazon.className = "heart-particle";
    corazon.textContent = corazones[indice % corazones.length];
    corazon.style.setProperty("--heart-left", `${(indice * 37) % 96}%`);
    corazon.style.setProperty("--heart-delay", `${(indice % 8) * 0.07}s`);
    corazon.style.setProperty("--heart-size", `${18 + (indice % 4) * 5}px`);
    fragmento.append(corazon);
  }
  lluviaCorazones.replaceChildren(fragmento);
}

function comprobarSeleccion() {
  const seleccion = seleccionActual.map((celda) => celda.dataset.letter).join("");
  const palabra = PALABRAS_SOPA.find((objetivo) => {
    const inversa = [...objetivo].reverse().join("");
    return seleccion === objetivo || seleccion === inversa;
  });

  if (!palabra) {
    sopaEstado.classList.remove("is-phrase", "is-revealing");
    sopaEstado.textContent = "No era una de las palabras. Probá otra línea.";
    limpiarSeleccion();
    return;
  }

  seleccionActual.forEach((celda) => {
    celda.classList.remove("is-selected");
    celda.classList.add("is-found");
  });
  limpiarSeleccion();

  if (!palabrasEncontradas.has(palabra)) {
    palabrasEncontradas.add(palabra);
    listaPalabras.querySelector(`[data-word="${palabra}"]`).classList.add("is-found");
  }
  sopaEstado.textContent = FRASES_SOPA[palabra];
  sopaEstado.classList.add("is-phrase");
  sopaEstado.classList.remove("is-revealing");
  void sopaEstado.offsetWidth;
  sopaEstado.classList.add("is-revealing");

  if (
    palabrasEncontradas.size === PALABRAS_SOPA.length
    && !sopaContenedor.classList.contains("is-complete")
  ) {
    celebrarSopa();
  }
}

function reiniciarSopa() {
  palabrasEncontradas.clear();
  inicioSeleccion = null;
  inicioSeleccionTeclado = null;
  arrastrando = false;
  limpiarSeleccion();
  sopaTablero.querySelectorAll(".is-found").forEach((celda) => celda.classList.remove("is-found"));
  listaPalabras.querySelectorAll(".is-found").forEach((palabra) => palabra.classList.remove("is-found"));
  sopaContenedor.classList.remove("is-complete");
  lluviaCorazones.replaceChildren();
  sopaEstado.classList.remove("is-phrase", "is-revealing");
  sopaEstado.textContent = "Encontrá HERMOSA, GRACIOSA y TIERNA.";
}

function obtenerCelda(elemento) {
  return elemento instanceof Element ? elemento.closest(".letter-cell") : null;
}

function moverFocoCelda(celdaActual, cambioFila, cambioColumna) {
  const coordenadas = coordenadasDeCelda(celdaActual);
  const fila = Math.max(0, Math.min(TAMANO_SOPA - 1, coordenadas.fila + cambioFila));
  const columna = Math.max(0, Math.min(TAMANO_SOPA - 1, coordenadas.columna + cambioColumna));
  const siguiente = sopaTablero.querySelector(`[data-row="${fila}"][data-column="${columna}"]`);
  if (!siguiente) return;

  sopaTablero.querySelectorAll(".letter-cell").forEach((celda) => {
    celda.tabIndex = celda === siguiente ? 0 : -1;
  });
  siguiente.focus();
}

function crearPuerta(item, indice) {
  const disponible = estaDisponible(item.dia);
  const abierta = diasAbiertos.includes(item.dia);
  const quemada = item.dia === 18 && estadoCumplidosDia18.quemado;
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "door";
  boton.style.gridArea = `d${item.dia}`;
  boton.style.setProperty("--door-delay", `${indice * 24}ms`);
  boton.classList.toggle("is-locked", !disponible && !quemada);
  boton.classList.toggle("is-open", abierta && !quemada);
  boton.classList.toggle("is-burned", quemada);
  boton.disabled = quemada;
  boton.setAttribute(
    "aria-label",
    quemada
      ? "Día 18, quemado y cerrado"
      : `Día ${item.dia}, ${abierta ? "abierto" : disponible ? "disponible para abrir" : "bloqueado"}`,
  );
  if (!quemada) boton.setAttribute("aria-haspopup", "dialog");
  boton.dataset.dia = String(item.dia);

  const numero = document.createElement("span");
  numero.className = "door-number";
  numero.textContent = quemada ? "quemado" : abierta ? "abierto" : String(item.dia);

  const decoracion = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  decoracion.classList.add("door-icon");
  decoracion.setAttribute("aria-hidden", "true");
  const uso = document.createElementNS("http://www.w3.org/2000/svg", "use");
  uso.setAttribute("href", `#icon-${ICONOS[indice % ICONOS.length]}`);
  decoracion.append(uso);

  const candado = document.createElement("span");
  candado.className = "door-lock";
  candado.setAttribute("aria-hidden", "true");
  candado.textContent = "🔒";

  boton.append(numero, decoracion, candado);
  boton.addEventListener("click", () => {
    if (quemada || (item.dia === 18 && estadoCumplidosDia18.quemado)) return;
    if (!estaDisponible(item.dia)) {
      boton.classList.remove("is-shaking");
      void boton.offsetWidth;
      boton.classList.add("is-shaking");
      aviso.textContent = `Todavía no, esperá hasta el ${item.dia} de diciembre.`;
      return;
    }

    aviso.textContent = "";
    if (!diasAbiertos.includes(item.dia)) {
      diasAbiertos.push(item.dia);
      guardarDiasAbiertos();
      boton.classList.add("is-open");
      boton.classList.remove("is-locked");
      numero.textContent = "abierto";
      boton.setAttribute("aria-label", `Día ${item.dia}, abierto`);
    }
    mostrarMensaje(item);
  });
  boton.addEventListener("animationend", () => boton.classList.remove("is-shaking"));

  if (!quemada && comentarios[item.dia]) {
    mostrarComentarioEnPuerta(boton, item.dia, comentarios[item.dia]);
  }
  return boton;
}

function prepararCartaFinal(mensaje) {
  arbolFinal.classList.remove("is-illuminating");
  void arbolFinal.offsetWidth;
  arbolFinal.classList.add("is-illuminating");
}

function mostrarMensaje(item) {
  mensajeActual = item;
  if (item.dia === 6) actualizarRasca();
  reproductorCancion.hidden = item.dia !== 1;
  sopaContenedor.hidden = item.dia !== 3;
  acertijoContenedor.hidden = item.dia !== 4;
  cubileteContenedor.hidden = item.dia !== 5;
  rascaContenedor.hidden = item.dia !== 6;
  galletaContenedor.hidden = item.dia !== 7;
  sobreContenedor.hidden = item.dia !== 8;
  ahorcadoContenedor.hidden = item.dia !== 9;
  chisteContenedor.hidden = item.dia !== 13;
  huevoContenedor.hidden = item.dia !== 15;
  dibujoContenedor.hidden = item.dia !== 17;
  cumplidosContenedor.hidden = item.dia !== 18;
  experienciaFinal.hidden = item.dia !== 24;
  bolaOchoContenedor.hidden = item.dia !== 10;
  tragamonedasContenedor.hidden = item.dia !== 20;
  memotestContenedor.hidden = item.dia !== 22;
  modal.classList.toggle("is-final-day", item.dia === 24);
  formularioDetectorMentiras.hidden = item.dia !== 19;
  formularioComentario.hidden = item.dia === 3 || item.dia === 4
    || item.dia === 11
    || item.dia === 24
    || item.dia === 17
    || item.dia === 18
    || item.dia === 19
    || item.dia === 10
    || item.dia === 14
    || item.dia === 23
    || (item.dia === 5 && !estadoGuardadoCubilete?.completado)
    || (item.dia === 6 && (!estadoRascaDia || estadoRascaDia.rascados.length !== botonesCorazones.length))
    || (item.dia === 8 && !sobreAbierto)
    || (item.dia === 9 && !ahorcadoGanado())
    || (item.dia === 15 && toquesHuevo < TOQUES_HUEVO)
    || (item.dia === 22 && !memotestGanado);
  if (item.dia === 19) {
    formularioDetectorMentiras.reset();
    respuestaDetectorMentiras.hidden = true;
    respuestaDetectorMentiras.textContent = "";
    entradaDetectorMentiras.setCustomValidity("");
  }
  if (item.dia === 10) {
    formularioBolaOcho.reset();
    entradaBolaOcho.setCustomValidity("");
    respuestaBolaOcho.hidden = true;
    respuestaBolaOcho.textContent = "";
  }
  if (item.dia === 24) prepararCartaFinal(item.mensaje);
  if (item.dia === 3) reiniciarSopa();
  if (item.dia === 4) reiniciarAcertijo();
  modalDia.textContent = `Día ${item.dia}`;
  modalTitulo.textContent = item.titulo;
  modalMensaje.textContent = item.mensaje;
  modalMensaje.hidden = !item.mensaje || item.dia === 24;
  modalEmoji.textContent = item.emoji || "";
  modalEmoji.hidden = !item.emoji;
  modalEmoji.classList.toggle("magic-eight-ball-emoji", item.dia === 10);
  if (item.dia === 5) actualizarCubilete();
  if (item.dia === 7) actualizarGalleta();
  if (item.dia === 8) actualizarSobre();
  if (item.dia === 9) actualizarAhorcado();
  if (item.dia === 13) prepararChiste();
  if (item.dia === 15) actualizarHuevo();
  if (item.dia === 18) prepararCumplidosDia18();
  if (item.dia === 20) actualizarTragamonedas();
  if (item.dia === 22) prepararMemotest();

  if (item.imagen) {
    modalImagen.src = item.imagen;
    modalImagen.alt = `Imagen para el día ${item.dia}`;
    modalImagen.hidden = false;
  } else {
    modalImagen.removeAttribute("src");
    modalImagen.alt = "";
    modalImagen.hidden = true;
  }

  entradaComentario.value = comentarios[item.dia] || "";
  entradaComentario.setCustomValidity("");
  botonGuardarComentario.textContent = comentarios[item.dia]
    ? "Actualizar mi mensaje"
    : "Guardar en mi regalo";

  modal.showModal();
  cerrarModal.focus();
  if (item.dia === 24) {
    const demoraCarta = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 3200;
    temporizadorCartaFinal = window.setTimeout(() => {
      temporizadorCartaFinal = null;
      if (!modal.open || mensajeActual?.dia !== 24) return;
      regaloFinalEtapa.hidden = false;
    }, demoraCarta);
  }
}

function actualizarControlCancion() {
  const reproduciendo = !audioRegalo.paused && !audioRegalo.ended;
  iconoCancion.textContent = reproduciendo ? "Ⅱ" : "▶";
  botonCancion.setAttribute(
    "aria-label",
    reproduciendo ? "Pausar la canción del primer regalo" : "Reproducir la canción del primer regalo",
  );
  botonCancion.setAttribute("aria-pressed", String(reproduciendo));
}

let intentoReproduccion = 0;

async function alternarCancion() {
  if (!audioRegalo.paused) {
    intentoReproduccion += 1;
    audioRegalo.pause();
    actualizarControlCancion();
    return;
  }

  const intentoActual = ++intentoReproduccion;
  try {
    await audioRegalo.play();
    if (intentoActual === intentoReproduccion) actualizarControlCancion();
  } catch (error) {
    if (intentoActual !== intentoReproduccion) return;
    console.warn("No se pudo reproducir la canción del primer regalo.", error);
    audioRegalo.pause();
    audioRegalo.currentTime = 0;
    actualizarControlCancion();
    aviso.textContent = "No se pudo reproducir la canción. Revisá que el archivo MP3 esté disponible.";
  }
}

function detenerCancion() {
  intentoReproduccion += 1;
  audioRegalo.pause();
  audioRegalo.currentTime = 0;
  actualizarControlCancion();
}

function cerrarVentana() {
  if (modal.open) modal.close();
  detenerCancion();
  detenerTemporizadorMemotest();
}

function reiniciarAcertijo() {
  entradaAcertijo.value = "";
  entradaAcertijo.readOnly = false;
  botonResponderAcertijo.disabled = false;
  entradaAcertijo.removeAttribute("aria-invalid");
  estadoAcertijo.textContent = "";
  estadoAcertijo.classList.remove("is-correct", "is-incorrect");
}

function ordenarVasosCubilete(ordenIds) {
  ordenVasosCubilete = ordenIds.map(
    (id) => vasosCubilete.find((vaso) => Number(vaso.dataset.cupId) === id),
  );
  tableroCubilete.append(...ordenVasosCubilete);
  ordenVasosCubilete.forEach((vaso, indice) => {
    vaso.querySelector(".shell-cup-number").textContent = String(indice + 1);
    vaso.setAttribute("aria-label", `Elegir vaso ${indice + 1}`);
  });
}

function reiniciarCubilete() {
  if (temporizadorCubilete !== null) {
    window.clearTimeout(temporizadorCubilete);
    temporizadorCubilete = null;
  }
  mezclandoCubilete = false;
  listoParaElegirCubilete = false;
  rondaActualCubilete = 1;
  rondasGanadasCubilete = 0;
  mezclasHechasCubilete = 0;
  objetivoCubilete = null;
  ordenarVasosCubilete([0, 1, 2]);
  vasosCubilete.forEach((vaso) => {
    vaso.disabled = true;
    vaso.classList.remove("is-lifted", "is-result-target", "is-wrong");
    vaso.style.removeProperty("transform");
    vaso.style.removeProperty("transition");
    const imagen = vaso.querySelector(".shell-pompom");
    imagen.removeAttribute("src");
    imagen.hidden = true;
  });
  botonIniciarCubilete.hidden = false;
  botonIniciarCubilete.disabled = false;
  botonIniciarCubilete.textContent = "Mostrar y mezclar";
  estadoCubilete.textContent = "Tocá el botón para empezar.";
}

function actualizarCubilete() {
  reiniciarCubilete();
  if (!estadoGuardadoCubilete?.completado) {
    formularioComentario.hidden = true;
    return;
  }

  ordenarVasosCubilete(estadoGuardadoCubilete.orden);
  const vasoObjetivo = vasosCubilete.find(
    (vaso) => Number(vaso.dataset.cupId) === estadoGuardadoCubilete.objetivo,
  );
  const vasoElegido = vasosCubilete.find(
    (vaso) => Number(vaso.dataset.cupId) === estadoGuardadoCubilete.elegido,
  );
  const gano = estadoGuardadoCubilete.rondasGanadas === MEZCLAS_POR_RONDA_CUBILETE.length;
  const imagen = vasoObjetivo.querySelector(".shell-pompom");
  imagen.src = "assets/images/pompurin.png";
  imagen.hidden = false;
  vasoObjetivo.classList.add("is-lifted", "is-result-target");
  vasoElegido.disabled = true;
  vasoElegido.classList.toggle("is-wrong", !gano);
  ordenVasosCubilete.forEach((vaso) => {
    vaso.disabled = true;
  });
  botonIniciarCubilete.hidden = true;
  estadoCubilete.textContent = gano
    ? "¡Ganaste las tres rondas! ¡Pompompurin es tuyo! 💛"
    : `¡Fin del juego! Ganaste ${estadoGuardadoCubilete.rondasGanadas} de 3 rondas. Pompompurin estaba debajo de otro vaso. 💛`;
  formularioComentario.hidden = false;
  if (gano) registrarPompom("dia-5");
}

function mezclarVasosCubilete() {
  const indiceRonda = rondaActualCubilete - 1;
  if (mezclasHechasCubilete >= MEZCLAS_POR_RONDA_CUBILETE[indiceRonda]) {
    mezclandoCubilete = false;
    listoParaElegirCubilete = true;
    ordenarVasosCubilete(ordenVasosCubilete.map((vaso) => Number(vaso.dataset.cupId)));
    vasosCubilete.forEach((vaso) => {
      vaso.disabled = false;
      vaso.style.removeProperty("transform");
      vaso.style.removeProperty("transition");
    });
    estadoCubilete.textContent = `Ronda ${rondaActualCubilete} de 3: ¿dónde está Pompompurin?`;
    return;
  }

  // El vaso objetivo participa en cada intercambio para que nunca quede quieto.
  const primerIndice = ordenVasosCubilete.indexOf(objetivoCubilete);
  let segundoIndice = Math.floor(Math.random() * (ordenVasosCubilete.length - 1));
  if (segundoIndice >= primerIndice) segundoIndice += 1;
  const distancia = (tableroCubilete.clientWidth - 16) / 3 + 8;
  const primerVaso = ordenVasosCubilete[primerIndice];
  const segundoVaso = ordenVasosCubilete[segundoIndice];
  [primerVaso, segundoVaso].forEach((vaso) => {
    vaso.style.transition = `transform ${DURACION_MEZCLA_CUBILETE[indiceRonda]}ms ease-in-out`;
  });
  primerVaso.style.transform = `translateX(${(segundoIndice - primerIndice) * distancia}px)`;
  segundoVaso.style.transform = `translateX(${(primerIndice - segundoIndice) * distancia}px)`;

  temporizadorCubilete = window.setTimeout(() => {
    [ordenVasosCubilete[primerIndice], ordenVasosCubilete[segundoIndice]] = [
      ordenVasosCubilete[segundoIndice],
      ordenVasosCubilete[primerIndice],
    ];
    ordenarVasosCubilete(ordenVasosCubilete.map((vaso) => Number(vaso.dataset.cupId)));
    vasosCubilete.forEach((vaso) => {
      vaso.style.removeProperty("transform");
      vaso.style.removeProperty("transition");
    });
    mezclasHechasCubilete += 1;
    temporizadorCubilete = window.setTimeout(
      mezclarVasosCubilete,
      PAUSA_MEZCLA_CUBILETE[indiceRonda],
    );
  }, DURACION_MEZCLA_CUBILETE[indiceRonda]);
}

function iniciarRondaCubilete() {
  mezclandoCubilete = true;
  listoParaElegirCubilete = false;
  mezclasHechasCubilete = 0;
  vasosCubilete.forEach((vaso) => vaso.classList.remove("is-result-target", "is-wrong"));
  ordenVasosCubilete.forEach((vaso) => vaso.classList.add("is-lifted"));
  vasosCubilete.forEach((vaso) => {
    vaso.disabled = true;
  });
  estadoCubilete.textContent = `Ronda ${rondaActualCubilete} de 3: mirá dónde está Pompompurin.`;

  temporizadorCubilete = window.setTimeout(() => {
    temporizadorCubilete = null;
    ordenVasosCubilete.forEach((vaso) => vaso.classList.remove("is-lifted"));
    estadoCubilete.textContent = `Ronda ${rondaActualCubilete}: ¡mezclo los vasos!`;
    mezclarVasosCubilete();
  }, 800);
}

function iniciarCubilete() {
  if (mezclandoCubilete || estadoGuardadoCubilete?.completado) return;
  rondaActualCubilete = 1;
  rondasGanadasCubilete = 0;
  objetivoCubilete = vasosCubilete[Math.floor(Math.random() * vasosCubilete.length)];
  const imagen = objetivoCubilete.querySelector(".shell-pompom");
  imagen.src = "assets/images/pompurin.png";
  imagen.hidden = false;
  botonIniciarCubilete.disabled = true;
  botonIniciarCubilete.hidden = true;
  iniciarRondaCubilete();
}

function elegirVasoCubilete(vasoElegido) {
  if (!listoParaElegirCubilete) return;
  if (vasosCubilete.some((vaso) => vaso.disabled)) return;
  listoParaElegirCubilete = false;

  const idObjetivo = Number(objetivoCubilete.dataset.cupId);
  const idElegido = Number(vasoElegido.dataset.cupId);
  vasosCubilete.forEach((vaso) => {
    vaso.disabled = true;
  });
  if (idElegido === idObjetivo) {
    rondasGanadasCubilete += 1;
    objetivoCubilete.classList.add("is-lifted", "is-result-target");
    if (rondasGanadasCubilete < MEZCLAS_POR_RONDA_CUBILETE.length) {
      rondaActualCubilete += 1;
      mezclandoCubilete = true;
      estadoCubilete.textContent = `¡Correcto! Llevás ${rondasGanadasCubilete} de 3 rondas seguidas.`;
      temporizadorCubilete = window.setTimeout(() => {
        temporizadorCubilete = null;
        iniciarRondaCubilete();
      }, 900);
      return;
    }
  } else {
    objetivoCubilete.classList.add("is-lifted", "is-result-target");
    vasoElegido.classList.add("is-wrong");
  }

  estadoGuardadoCubilete = {
    objetivo: idObjetivo,
    elegido: idElegido,
    orden: ordenVasosCubilete.map((vaso) => Number(vaso.dataset.cupId)),
    rondasGanadas: rondasGanadasCubilete,
    completado: true,
  };
  try {
    localStorage.setItem(CLAVE_CUBILETE, JSON.stringify(estadoGuardadoCubilete));
  } catch (error) {
    console.warn("No se pudo guardar el resultado del cubilete del día 5.", error);
    aviso.textContent = "El resultado del juego no se pudo guardar para la próxima visita.";
  }
  actualizarCubilete();
}

function actualizarContadorPompom() {
  contadorPompom.textContent = String(pompomEncontrados.length);
  contadorPompom.parentElement.setAttribute(
    "aria-label",
    `Pompompurins encontrados: ${pompomEncontrados.length} de ${TOTAL_POMPOM}`,
  );
}

function registrarPompom(id) {
  if (pompomEncontrados.includes(id) || pompomEncontrados.length >= TOTAL_POMPOM) return;

  pompomEncontrados.push(id);
  try {
    localStorage.setItem(CLAVE_POMPOM, JSON.stringify(pompomEncontrados));
  } catch (error) {
    console.warn("No se pudo guardar el contador de Pompompurins.", error);
    aviso.textContent = "Pompompurin apareció, pero no se pudo guardar el contador para la próxima visita.";
  }
  actualizarContadorPompom();
}

function actualizarHuevo() {
  const roto = toquesHuevo >= TOQUES_HUEVO;
  botonHuevo.disabled = roto;
  botonHuevo.setAttribute(
    "aria-label",
    roto ? "Huevo roto; Pompompurin descubierto" : "Tocar el huevo",
  );
  huevoEntero.hidden = roto;
  botonHuevo.classList.toggle("is-broken", roto);
  imagenPremioHuevo.hidden = !roto;
  if (roto) {
    imagenPremioHuevo.src = "assets/images/pompurin.png";
    feedbackHuevo.textContent = "encontraste el tercer pompompurin!";
    registrarPompom("dia-15");
  } else {
    imagenPremioHuevo.removeAttribute("src");
    feedbackHuevo.textContent = "";
  }
  if (mensajeActual?.dia === 15) formularioComentario.hidden = !roto;
}

function tocarHuevo() {
  if (toquesHuevo >= TOQUES_HUEVO) return;

  toquesHuevo += 1;
  if (puedeGuardarProgresoHuevo) {
    try {
      localStorage.setItem(CLAVE_HUEVO, String(toquesHuevo));
    } catch (error) {
      puedeGuardarProgresoHuevo = false;
      console.warn("No se pudo guardar el progreso del huevo del día 15.", error);
      aviso.textContent = "El huevo se sigue rompiendo, pero el navegador no pudo guardar el progreso.";
    }
  }

  botonHuevo.classList.remove("is-tapping");
  void botonHuevo.offsetWidth;
  botonHuevo.classList.add("is-tapping");
  actualizarHuevo();
}

function coordenadasDibujo(evento) {
  const limites = lienzoDibujo.getBoundingClientRect();
  return {
    x: (evento.clientX - limites.left) * lienzoDibujo.width / limites.width,
    y: (evento.clientY - limites.top) * lienzoDibujo.height / limites.height,
  };
}

function iniciarTrazoDibujo(evento) {
  if (!evento.isPrimary || (evento.pointerType === "mouse" && evento.button !== 0)) return;

  evento.preventDefault();
  dibujando = true;
  lienzoDibujo.setPointerCapture(evento.pointerId);
  const punto = coordenadasDibujo(evento);
  contextoDibujo.beginPath();
  contextoDibujo.moveTo(punto.x, punto.y);
  contextoDibujo.lineTo(punto.x, punto.y);
  contextoDibujo.strokeStyle = colorDibujo;
  contextoDibujo.lineWidth = 7 * lienzoDibujo.width / lienzoDibujo.getBoundingClientRect().width;
  contextoDibujo.lineCap = "round";
  contextoDibujo.lineJoin = "round";
  contextoDibujo.stroke();
  estadoDibujo.textContent = "";
}

function continuarTrazoDibujo(evento) {
  if (!dibujando) return;

  const punto = coordenadasDibujo(evento);
  contextoDibujo.lineTo(punto.x, punto.y);
  contextoDibujo.stroke();
}

function terminarTrazoDibujo() {
  dibujando = false;
  contextoDibujo.closePath();
}

function borrarDibujo() {
  contextoDibujo.fillStyle = "#fff";
  contextoDibujo.fillRect(0, 0, lienzoDibujo.width, lienzoDibujo.height);
  estadoDibujo.textContent = "Dibujo borrado.";
}

function descargarDibujo() {
  const enlace = document.createElement("a");
  enlace.download = "dibujito-dia-17.png";
  enlace.href = lienzoDibujo.toDataURL("image/png");
  enlace.click();
  estadoDibujo.textContent = "Dibujito descargado. ¡Dámelo por WhatsApp! ❤️";
}

function prepararCumplidosDia18() {
  const ultimoIndice = estadoCumplidosDia18.indices.at(-1);
  listaCumplidos.replaceChildren();
  if (ultimoIndice !== undefined) {
    const cumplido = document.createElement("li");
    cumplido.textContent = CUMPLIDOS_DIA_18[ultimoIndice];
    listaCumplidos.append(cumplido);
  }
  botonPedirCumplido.disabled = estadoCumplidosDia18.quemado;
  estadoCumplidos.textContent = "";
  fuegoCumplidos.textContent = "";
  cumplidosContenedor.classList.remove("is-burning");
}

function marcarPuertaDia18Quemada() {
  const puerta = calendario.querySelector('[data-dia="18"]');
  if (!puerta) return;

  puerta.disabled = true;
  puerta.classList.remove("is-open", "is-locked", "has-comment");
  puerta.classList.add("is-burned");
  puerta.querySelector(".door-number").textContent = "quemado";
  puerta.setAttribute("aria-label", "Día 18, quemado y cerrado");
  puerta.removeAttribute("aria-haspopup");
}

function quemarRegaloDia18() {
  botonPedirCumplido.disabled = true;
  fuegoCumplidos.textContent = "🔥 🔥 🔥";
  estadoCumplidos.textContent = "🔥 ¡El regalo se quemó! 🔥";
  cumplidosContenedor.classList.add("is-burning");
  modal.classList.add("is-burning");
  marcarPuertaDia18Quemada();
  temporizadorCierreDia18 = window.setTimeout(() => {
    temporizadorCierreDia18 = null;
    cerrarVentana();
  }, 1700);
}

function pedirCumplidoDia18() {
  if (estadoCumplidosDia18.quemado) return;

  const disponibles = CUMPLIDOS_DIA_18
    .map((_, indice) => indice)
    .filter((indice) => !estadoCumplidosDia18.indices.includes(indice));
  if (disponibles.length === 0) return;

  const indice = disponibles[Math.floor(Math.random() * disponibles.length)];
  estadoCumplidosDia18.indices.push(indice);
  const cumplido = document.createElement("li");
  cumplido.textContent = CUMPLIDOS_DIA_18[indice];
  listaCumplidos.replaceChildren(cumplido);
  cumplido.scrollIntoView({ block: "nearest" });

  if (estadoCumplidosDia18.indices.length === CUMPLIDOS_DIA_18.length) {
    estadoCumplidosDia18.quemado = true;
  }
  guardarEstadoCumplidosDia18();
  if (estadoCumplidosDia18.quemado) quemarRegaloDia18();
}

function responderBolaOcho(evento) {
  evento.preventDefault();
  if (!entradaBolaOcho.value.trim()) {
    entradaBolaOcho.setCustomValidity("Escribí una pregunta para la bola 8.");
    entradaBolaOcho.reportValidity();
    return;
  }

  const indice = Math.floor(Math.random() * RESPUESTAS_BOLA_8.length);
  respuestaBolaOcho.textContent = RESPUESTAS_BOLA_8[indice];
  respuestaBolaOcho.hidden = false;
}

function prepararChiste() {
  botonNoSe.hidden = false;
  respuestaChiste.hidden = true;
}

function actualizarTiempoMemotest() {
  const minutos = Math.floor(tiempoRestanteMemotest / 60);
  const segundos = String(tiempoRestanteMemotest % 60).padStart(2, "0");
  tiempoMemotest.textContent = `Tiempo: ${minutos}:${segundos}`;
}

function detenerTemporizadorMemotest() {
  if (temporizadorMemotest !== null) {
    window.clearInterval(temporizadorMemotest);
    temporizadorMemotest = null;
  }
}

function iniciarTemporizadorMemotest() {
  if (temporizadorMemotest !== null || memotestTerminado) return;

  temporizadorMemotest = window.setInterval(() => {
    tiempoRestanteMemotest -= 1;
    actualizarTiempoMemotest();
    if (tiempoRestanteMemotest <= 0) terminarMemotest(false);
  }, 1000);
}

function barajarCartasMemotest(cartas) {
  for (let indice = cartas.length - 1; indice > 0; indice -= 1) {
    const aleatorio = Math.floor(Math.random() * (indice + 1));
    [cartas[indice], cartas[aleatorio]] = [cartas[aleatorio], cartas[indice]];
  }
  return cartas;
}

function ocultarCartaMemotest(carta) {
  carta.textContent = "❄️";
  carta.classList.remove("is-flipped");
  carta.setAttribute("aria-pressed", "false");
  carta.setAttribute("aria-label", `Carta ${carta.dataset.numero}, oculta`);
}

function revelarCartaMemotest(carta) {
  carta.textContent = carta.dataset.simbolo;
  carta.classList.add("is-flipped");
  carta.setAttribute("aria-pressed", "true");
  carta.setAttribute(
    "aria-label",
    carta.dataset.comodin === "true"
      ? "Comodín, carta revelada"
      : `Carta ${carta.dataset.numero}, ${carta.dataset.simbolo}`,
  );
}

function marcarCartaMemotest(carta) {
  carta.disabled = true;
  carta.classList.add("is-matched");
  carta.setAttribute(
    "aria-label",
    carta.dataset.comodin === "true"
      ? "Comodín encontrado"
      : `Pareja encontrada: ${carta.dataset.simbolo}`,
  );
}

function terminarMemotest(gano) {
  if (memotestTerminado) return;

  memotestTerminado = true;
  memotestGanado = gano;
  detenerTemporizadorMemotest();
  if (ocultarCartasMemotest !== null) {
    window.clearTimeout(ocultarCartasMemotest);
    ocultarCartasMemotest = null;
  }
  bloqueoMemotest = false;
  primeraCartaMemotest = null;

  if (gano) {
    [...tableroMemotest.children]
      .filter((carta) => !carta.classList.contains("is-matched"))
      .forEach((carta) => {
        revelarCartaMemotest(carta);
        marcarCartaMemotest(carta);
      });
    estadoMemotest.textContent = `¡Ganaste! Encontraste las ${TOTAL_PAREJAS_MEMOTEST} parejas.`;
    if (mensajeActual?.dia === 22) formularioComentario.hidden = false;
  } else {
    tableroMemotest.querySelectorAll("button").forEach((carta) => {
      carta.disabled = true;
    });
    estadoMemotest.textContent = `Se acabó el tiempo. Encontraste ${paresEncontradosMemotest} de ${TOTAL_PAREJAS_MEMOTEST} parejas.`;
  }
  botonReiniciarMemotest.hidden = false;
}

function voltearCartaMemotest(carta) {
  if (
    memotestTerminado
    || bloqueoMemotest
    || carta.disabled
    || carta === primeraCartaMemotest
  ) {
    return;
  }
  if (temporizadorMemotest === null) iniciarTemporizadorMemotest();

  revelarCartaMemotest(carta);
  if (primeraCartaMemotest === null) {
    primeraCartaMemotest = carta;
    return;
  }

  const segundaCartaMemotest = carta;
  const combina = primeraCartaMemotest.dataset.comodin === "true"
    || segundaCartaMemotest.dataset.comodin === "true"
    || primeraCartaMemotest.dataset.pareja === segundaCartaMemotest.dataset.pareja;
  if (combina) {
    marcarCartaMemotest(primeraCartaMemotest);
    marcarCartaMemotest(segundaCartaMemotest);
    paresEncontradosMemotest += 1;
    primeraCartaMemotest = null;
    estadoMemotest.textContent = `Parejas encontradas: ${paresEncontradosMemotest} de ${TOTAL_PAREJAS_MEMOTEST}.`;
    if (paresEncontradosMemotest === TOTAL_PAREJAS_MEMOTEST) terminarMemotest(true);
    return;
  }

  bloqueoMemotest = true;
  estadoMemotest.textContent = "No coinciden. ¡Probá otra vez!";
  ocultarCartasMemotest = window.setTimeout(() => {
    ocultarCartaMemotest(primeraCartaMemotest);
    ocultarCartaMemotest(segundaCartaMemotest);
    primeraCartaMemotest = null;
    bloqueoMemotest = false;
    ocultarCartasMemotest = null;
  }, 850);
}

function prepararMemotest() {
  detenerTemporizadorMemotest();
  if (ocultarCartasMemotest !== null) {
    window.clearTimeout(ocultarCartasMemotest);
    ocultarCartasMemotest = null;
  }
  tiempoRestanteMemotest = TIEMPO_LIMITE_MEMOTEST;
  paresEncontradosMemotest = 0;
  primeraCartaMemotest = null;
  bloqueoMemotest = false;
  memotestTerminado = false;
  memotestGanado = false;
  botonReiniciarMemotest.hidden = true;
  actualizarTiempoMemotest();
  estadoMemotest.textContent = "Volteá una carta para empezar. El comodín combina con cualquier carta.";
  if (mensajeActual?.dia === 22) formularioComentario.hidden = true;

  const cartas = [];
  SIMBOLOS_MEMOTEST.slice(0, TOTAL_PAREJAS_MEMOTEST).forEach((simbolo, pareja) => {
    cartas.push(
      { simbolo, pareja: String(pareja), comodin: false },
      { simbolo, pareja: String(pareja), comodin: false },
    );
  });
  cartas.push({ simbolo: "🃏", pareja: "", comodin: true });

  const fragmento = document.createDocumentFragment();
  barajarCartasMemotest(cartas).forEach((datos, indice) => {
    const carta = document.createElement("button");
    carta.type = "button";
    carta.className = "memotest-card";
    carta.dataset.numero = String(indice + 1);
    carta.dataset.simbolo = datos.simbolo;
    carta.dataset.pareja = datos.pareja;
    carta.dataset.comodin = String(datos.comodin);
    carta.textContent = "❄️";
    carta.setAttribute("aria-label", `Carta ${indice + 1}, oculta`);
    carta.setAttribute("aria-pressed", "false");
    carta.addEventListener("click", () => voltearCartaMemotest(carta));
    fragmento.append(carta);
  });
  tableroMemotest.replaceChildren(fragmento);
}

function actualizarTragamonedas() {
  const regalo = estadoTragamonedas.ganoUltimoGiro
    ? REGALOS_TRAGAMONEDAS[estadoTragamonedas.indice]
    : null;
  rodillosTragamonedas.forEach((rodillo, indice) => {
    rodillo.textContent = estadoTragamonedas.simbolos[indice] || "🎁";
  });
  cuentaRegalosTragamonedas.textContent = `Regalos recibidos: ${estadoTragamonedas.cantidad}`;
  resultadoTragamonedas.hidden = estadoTragamonedas.ganoUltimoGiro === null;
  if (regalo) {
    emojiRegaloTragamonedas.textContent = regalo.emoji;
    tituloRegaloTragamonedas.textContent = regalo.titulo;
  } else if (estadoTragamonedas.ganoUltimoGiro === false) {
    emojiRegaloTragamonedas.textContent = "🎰";
    tituloRegaloTragamonedas.textContent = "Esta vez no hubo premio";
  }
}

function elegirSimbolosPerdedores() {
  const simbolos = Array.from(
    { length: rodillosTragamonedas.length },
    () => SIMBOLOS_TRAGAMONEDAS[Math.floor(Math.random() * SIMBOLOS_TRAGAMONEDAS.length)],
  );
  if (simbolos.every((simbolo) => simbolo === simbolos[0])) {
    const siguiente = (SIMBOLOS_TRAGAMONEDAS.indexOf(simbolos[0]) + 1)
      % SIMBOLOS_TRAGAMONEDAS.length;
    simbolos[2] = SIMBOLOS_TRAGAMONEDAS[siguiente];
  }
  return simbolos;
}

function girarTragamonedas() {
  const gano = Math.random() < PROBABILIDAD_PREMIO_TRAGAMONEDAS;
  const indice = gano
    ? Math.floor(Math.random() * REGALOS_TRAGAMONEDAS.length)
    : null;
  const regalo = gano ? REGALOS_TRAGAMONEDAS[indice] : null;
  estadoTragamonedas = {
    version: VERSION_ESTADO_TRAGAMONEDAS,
    cantidad: estadoTragamonedas.cantidad + Number(gano),
    indice,
    ganoUltimoGiro: gano,
    simbolos: regalo
      ? Array(rodillosTragamonedas.length).fill(regalo.emoji)
      : elegirSimbolosPerdedores(),
  };
  try {
    localStorage.setItem(CLAVE_TRAGAMONEDAS, JSON.stringify(estadoTragamonedas));
  } catch (error) {
    console.warn("No se pudo guardar el premio de la tragamonedas del día 20.", error);
    aviso.textContent = "Recibiste tu regalo, pero el navegador no pudo guardar el resultado para la próxima visita.";
  }

  actualizarTragamonedas();
  tragamonedas.classList.remove("is-spinning");
  void tragamonedas.offsetWidth;
  tragamonedas.classList.add("is-spinning");
}

function dibujarCobertura(canvas) {
  const contexto = canvas.getContext("2d", { willReadFrequently: true });
  if (!contexto) {
    console.error("No se pudo inicializar el rasca y gana del día 6.");
    estadoRasca.textContent = "No se pudo cargar el juego en este navegador.";
    return false;
  }

  const gradiente = contexto.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradiente.addColorStop(0, "#f5f2e8");
  gradiente.addColorStop(.35, "#a9abb0");
  gradiente.addColorStop(.52, "#fffdf4");
  gradiente.addColorStop(.75, "#a7a9ae");
  gradiente.addColorStop(1, "#e8e5db");
  contexto.globalCompositeOperation = "source-over";
  contexto.clearRect(0, 0, canvas.width, canvas.height);
  contexto.fillStyle = gradiente;
  contexto.fillRect(0, 0, canvas.width, canvas.height);
  contexto.strokeStyle = "rgba(255,255,255,.62)";
  contexto.lineWidth = 3;
  for (let posicion = -canvas.height; posicion < canvas.width; posicion += 20) {
    contexto.beginPath();
    contexto.moveTo(posicion, 0);
    contexto.lineTo(posicion + canvas.height, canvas.height);
    contexto.stroke();
  }
  contexto.fillStyle = "#666971";
  contexto.font = "600 19px sans-serif";
  contexto.textAlign = "center";
  contexto.textBaseline = "middle";
  contexto.fillText("RASCA", canvas.width / 2, canvas.height / 2);
  return true;
}

function revelarCorazon(boton) {
  if (!estadoRascaDia || corazonesRascados.has(boton)) return;
  corazonesRascados.add(boton);
  const indice = Number(boton.dataset.heartNumber) - 1;
  estadoRascaDia.rascados = [...corazonesRascados]
    .map((corazon) => Number(corazon.dataset.heartNumber) - 1);
  try {
    localStorage.setItem(CLAVE_RASCA_DIA_6, JSON.stringify(estadoRascaDia));
  } catch (error) {
    console.warn("No se pudo guardar el progreso del ticket del día 6.", error);
    aviso.textContent = "El rasca se conserva mientras esta página siga abierta, pero no se pudo guardar para la próxima visita.";
  }
  boton.classList.add("is-scratched");
  boton.querySelector("canvas").hidden = true;
  boton.setAttribute("aria-pressed", "true");
  boton.disabled = true;
  const esPompom = estadoRascaDia.simbolos[indice] === "pompom";
  boton.setAttribute(
    "aria-label",
    esPompom
      ? `Casilla ${indice + 1} descubierta: Pompompurin`
      : `Casilla ${indice + 1} descubierta: ${estadoRascaDia.simbolos[indice]}`,
  );

  if (corazonesRascados.size === botonesCorazones.length) {
    const gano = estadoRascaDia.simbolos.every((simbolo) => simbolo === "pompom");
    estadoRasca.textContent = gano
      ? ""
      : "hoy no salió, capaz mañana si";
    premioRasca.hidden = !gano;
    imagenPremioRasca.hidden = !gano;
    if (gano) registrarPompom("dia-6");
    formularioComentario.hidden = false;
  } else {
    estadoRasca.textContent = `Casilla ${indice + 1} descubierta. Rascá las otras ${botonesCorazones.length - corazonesRascados.size}.`;
  }
}

function porcentajeRascado(canvas) {
  const contexto = canvas.getContext("2d");
  if (!contexto) return 0;
  const pixeles = contexto.getImageData(0, 0, canvas.width, canvas.height).data;
  let transparentes = 0;
  for (let indice = 3; indice < pixeles.length; indice += 4) {
    if (pixeles[indice] === 0) transparentes += 1;
  }
  return transparentes / (pixeles.length / 4);
}

function actualizarRasca() {
  corazonesRascados.clear();
  const estadoPersistido = cargarRascaDiario();
  if (estadoPersistido || estadoRascaDia?.fecha !== fechaLocal()) {
    estadoRascaDia = estadoPersistido;
  }
  boletoRasca.hidden = !estadoRascaDia;
  botonComprarRasca.disabled = Boolean(estadoRascaDia);
  botonComprarRasca.textContent = estadoRascaDia ? "Ya compraste hoy" : "Comprar ticket";
  premioRasca.hidden = true;
  imagenPremioRasca.hidden = true;
  formularioComentario.hidden = !estadoRascaDia
    || estadoRascaDia.rascados.length !== botonesCorazones.length;
  botonesCorazones.forEach((boton, indice) => {
    const canvas = boton.querySelector("canvas");
    const simbolo = estadoRascaDia?.simbolos[indice];
    const rascado = estadoRascaDia?.rascados.includes(indice) ?? false;
    const esPompom = simbolo === "pompom";
    const textoSimbolo = boton.querySelector(".scratch-symbol");
    const imagenSimbolo = boton.querySelector(".scratch-symbol-image");
    textoSimbolo.textContent = esPompom || !simbolo ? "" : simbolo;
    if (esPompom) imagenSimbolo.src = "assets/images/pompurin.png";
    imagenSimbolo.hidden = !esPompom;
    boton.classList.toggle("is-scratched", rascado);
    boton.setAttribute("aria-pressed", String(rascado));
    boton.setAttribute(
      "aria-label",
      rascado
        ? esPompom ? `Casilla ${indice + 1} descubierta: Pompompurin` : `Casilla ${indice + 1} descubierta: ${simbolo}`
        : `Casilla ${indice + 1}, cubierta; rascá para descubrir`,
    );
    boton.disabled = !estadoRascaDia || rascado;
    canvas.hidden = rascado || !estadoRascaDia;
    if (estadoRascaDia && !rascado) dibujarCobertura(canvas);
    if (rascado) corazonesRascados.add(boton);
  });

  if (!estadoRascaDia) {
    estadoRasca.textContent = "El gatito está esperando que le compres un ticket.";
    return;
  }

  const ticketCompleto = estadoRascaDia.rascados.length === botonesCorazones.length;
  const gano = estadoRascaDia.simbolos.every((simbolo) => simbolo === "pompom");
  estadoRasca.textContent = ticketCompleto
    ? gano
      ? ""
      : "hoy no salió, capaz mañana si"
    : `Ya compraste tu ticket de hoy. Rascá las casillas que faltan (${botonesCorazones.length - estadoRascaDia.rascados.length}).`;
  premioRasca.hidden = !ticketCompleto || !gano;
  imagenPremioRasca.hidden = !ticketCompleto || !gano;
}

function comprarRasca() {
  if (estadoRascaDia?.fecha === fechaLocal()) return;

  const fechaActual = new Date();
  const premioGarantizado = fechaActual.getMonth() === 11
    && fechaActual.getDate() >= 16
    && !pompomEncontrados.includes("dia-6");
  const gano = premioGarantizado || Math.random() < 0.2;
  const simbolos = gano
    ? Array(botonesCorazones.length).fill("pompom")
    : Array.from(
      { length: botonesCorazones.length },
      () => SIMBOLOS_RASCA_CON_POMPOM[
        Math.floor(Math.random() * SIMBOLOS_RASCA_CON_POMPOM.length)
      ],
    );
  if (!gano && simbolos.every((simbolo) => simbolo === "pompom")) {
    simbolos[0] = SIMBOLOS_RASCA[Math.floor(Math.random() * SIMBOLOS_RASCA.length)];
  }
  estadoRascaDia = {
    fecha: fechaLocal(),
    comprado: true,
    simbolos,
    rascados: [],
  };
  try {
    localStorage.setItem(CLAVE_RASCA_DIA_6, JSON.stringify(estadoRascaDia));
  } catch (error) {
    console.warn("No se pudo guardar la compra del ticket del día 6.", error);
    aviso.textContent = "El ticket se compró, pero el navegador no pudo guardar el límite diario para la próxima visita.";
  }
  actualizarRasca();
  estadoRasca.textContent = "¡Ticket comprado! Rascá las tres casillas para ver si ganaste.";
}

function actualizarGalleta() {
  const yaRotaHoy = estadoGalleta.ultimaFecha === fechaLocal()
    && estadoGalleta.frasesReveladas > 0;
  const todasReveladas = estadoGalleta.frasesReveladas === FRASES_GALLETA.length;
  const galletaRota = yaRotaHoy || todasReveladas;

  botonGalleta.disabled = galletaRota;
  botonGalleta.classList.toggle("is-broken", galletaRota);
  botonGalleta.setAttribute("aria-pressed", String(galletaRota));
  botonGalleta.setAttribute(
    "aria-label",
    galletaRota ? "Galleta rota por hoy" : "Romper la galleta de la fortuna",
  );
  cuentaGalleta.textContent = `Frases descubiertas: ${estadoGalleta.frasesReveladas} de ${FRASES_GALLETA.length}`;
  fraseGalleta.hidden = !galletaRota;
  if (galletaRota) {
    fraseGalleta.textContent = FRASES_GALLETA[estadoGalleta.frasesReveladas - 1];
  }

  if (todasReveladas) {
    feedbackGalleta.textContent = "Ya descubriste las 10 frases.";
  } else if (yaRotaHoy) {
    feedbackGalleta.textContent = "Ya rompiste la galleta hoy. Volvé mañana para descubrir otra frase.";
  } else if (estadoGalleta.frasesReveladas > 0) {
    feedbackGalleta.textContent = "Hay una nueva frase disponible para hoy.";
  } else {
    feedbackGalleta.textContent = "Tu primera frase te está esperando.";
  }
}

function romperGalleta() {
  if (botonGalleta.disabled) return;

  estadoGalleta = {
    frasesReveladas: estadoGalleta.frasesReveladas + 1,
    ultimaFecha: fechaLocal(),
  };
  try {
    localStorage.setItem(CLAVE_GALLETA, JSON.stringify(estadoGalleta));
  } catch (error) {
    console.warn("No se pudo guardar el progreso de la galleta de la fortuna.", error);
    aviso.textContent = "La frase se reveló, pero el navegador no pudo guardar el progreso para la próxima visita.";
  }
  actualizarGalleta();
}

function actualizarSobre() {
  formularioSobre.hidden = sobreAbierto;
  seccionSobreAbierto.hidden = !sobreAbierto;
  imagenSobrePremio.hidden = !sobreAbierto;
  dibujoSobre.classList.toggle("is-open", sobreAbierto);
  if (sobreAbierto) {
    imagenSobrePremio.src = "assets/images/pompurin.png";
    feedbackSobre.textContent = "¡Sobre abierto! 💛";
    feedbackSobre.classList.remove("is-error");
    entradaContrasena.removeAttribute("aria-invalid");
    formularioComentario.hidden = false;
    registrarPompom("dia-8");
  } else {
    imagenSobrePremio.removeAttribute("src");
    feedbackSobre.textContent = "";
    feedbackSobre.classList.remove("is-error");
    formularioComentario.hidden = true;
  }
}

function cantidadErroresAhorcado() {
  return [...letrasElegidasAhorcado]
    .filter((letra) => !PALABRA_AHORCADO.includes(letra)).length;
}

function ahorcadoGanado() {
  return [...PALABRA_AHORCADO].every((letra) => letrasElegidasAhorcado.has(letra));
}

function actualizarAhorcado() {
  const errores = cantidadErroresAhorcado();
  const ganada = ahorcadoGanado();
  const perdida = !ganada && errores >= MAX_ERRORES_AHORCADO;
  const revelarPalabra = ganada || perdida;

  palabraAhorcado.replaceChildren(
    ...[...PALABRA_AHORCADO].map((letra) => {
      const espacio = document.createElement("span");
      espacio.className = "hangman-slot";
      espacio.textContent = revelarPalabra || letrasElegidasAhorcado.has(letra) ? letra : "_";
      return espacio;
    }),
  );
  partesAhorcado.forEach((parte) => {
    parte.toggleAttribute("hidden", Number(parte.dataset.error) > errores);
  });
  tableroAhorcado.querySelectorAll("button").forEach((boton) => {
    const elegida = letrasElegidasAhorcado.has(boton.dataset.letter);
    boton.disabled = elegida || revelarPalabra;
    boton.classList.toggle("is-correct", elegida && PALABRA_AHORCADO.includes(boton.dataset.letter));
    boton.classList.toggle("is-wrong", elegida && !PALABRA_AHORCADO.includes(boton.dataset.letter));
    boton.setAttribute("aria-pressed", String(elegida));
  });

  estadoAhorcado.textContent = ganada
    ? "¡Descubriste VIAJE!"
    : perdida
      ? "Se terminaron los intentos. La palabra era VIAJE."
      : `Errores: ${errores} de ${MAX_ERRORES_AHORCADO}.`;
  fraseAhorcado.hidden = !ganada;
  botonReiniciarAhorcado.hidden = !revelarPalabra;
  if (mensajeActual?.dia === 9) formularioComentario.hidden = !ganada;
}

function elegirLetraAhorcado(letra) {
  if (
    letrasElegidasAhorcado.has(letra)
    || ahorcadoGanado()
    || cantidadErroresAhorcado() >= MAX_ERRORES_AHORCADO
  ) {
    return;
  }
  letrasElegidasAhorcado.add(letra);
  actualizarAhorcado();
}

function prepararAhorcado() {
  const fragmento = document.createDocumentFragment();
  [...LETRAS_AHORCADO].forEach((letra) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "hangman-letter";
    boton.dataset.letter = letra;
    boton.textContent = letra;
    boton.setAttribute("aria-label", `Probar la letra ${letra}`);
    boton.setAttribute("aria-pressed", "false");
    boton.addEventListener("click", () => elegirLetraAhorcado(letra));
    fragmento.append(boton);
  });
  tableroAhorcado.replaceChildren(fragmento);
  ahorcadoContenedor.addEventListener("keydown", (evento) => {
    if (evento.ctrlKey || evento.altKey || evento.metaKey || evento.key.length !== 1) return;
    const letra = evento.key.toUpperCase();
    if (!LETRAS_AHORCADO.includes(letra)) return;
    evento.preventDefault();
    elegirLetraAhorcado(letra);
  });
  botonReiniciarAhorcado.addEventListener("click", () => {
    letrasElegidasAhorcado.clear();
    actualizarAhorcado();
  });
  actualizarAhorcado();
}

crearTableroSopa();
MENSAJES.forEach((item, indice) => calendario.append(crearPuerta(item, indice)));
actualizarRasca();
prepararAhorcado();
actualizarContadorPompom();
if (
  estadoRascaDia?.rascados.length === botonesCorazones.length
  && estadoRascaDia.simbolos.every((simbolo) => simbolo === "pompom")
) registrarPompom("dia-6");
if (
  estadoGuardadoCubilete?.completado
  && estadoGuardadoCubilete.rondasGanadas === MEZCLAS_POR_RONDA_CUBILETE.length
) registrarPompom("dia-5");
if (sobreAbierto) registrarPompom("dia-8");
if (toquesHuevo >= TOQUES_HUEVO) registrarPompom("dia-15");
contextoDibujo.fillStyle = "#fff";
contextoDibujo.fillRect(0, 0, lienzoDibujo.width, lienzoDibujo.height);
botonesColorDibujo.forEach((boton) => {
  boton.addEventListener("click", () => {
    colorDibujo = boton.dataset.color;
    botonesColorDibujo.forEach((opcion) => {
      const seleccionado = opcion === boton;
      opcion.classList.toggle("is-selected", seleccionado);
      opcion.setAttribute("aria-pressed", String(seleccionado));
    });
  });
});
lienzoDibujo.addEventListener("pointerdown", iniciarTrazoDibujo);
lienzoDibujo.addEventListener("pointermove", continuarTrazoDibujo);
lienzoDibujo.addEventListener("pointerup", terminarTrazoDibujo);
lienzoDibujo.addEventListener("pointercancel", terminarTrazoDibujo);
lienzoDibujo.addEventListener("lostpointercapture", terminarTrazoDibujo);
botonBorrarDibujo.addEventListener("click", borrarDibujo);
botonDescargarDibujo.addEventListener("click", descargarDibujo);
botonHuevo.addEventListener("click", tocarHuevo);
botonPedirCumplido.addEventListener("click", pedirCumplidoDia18);
entradaBolaOcho.addEventListener("input", () => {
  entradaBolaOcho.setCustomValidity("");
  respuestaBolaOcho.hidden = true;
  respuestaBolaOcho.textContent = "";
});
formularioBolaOcho.addEventListener("submit", responderBolaOcho);
botonNoSe.addEventListener("click", () => {
  botonNoSe.hidden = true;
  respuestaChiste.hidden = false;
});
botonReiniciarMemotest.addEventListener("click", prepararMemotest);
botonGirarTragamonedas.addEventListener("click", girarTragamonedas);
botonGalleta.addEventListener("click", romperGalleta);
formularioSobre.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (entradaContrasena.value.trim() !== "2511") {
    feedbackSobre.textContent = "Esa contraseña no es correcta. Probá con la pista.";
    feedbackSobre.classList.add("is-error");
    entradaContrasena.setAttribute("aria-invalid", "true");
    entradaContrasena.focus();
    return;
  }

  sobreAbierto = true;
  try {
    localStorage.setItem(CLAVE_SOBRE, "true");
  } catch (error) {
    console.warn("No se pudo guardar el estado del sobre del día 8.", error);
    aviso.textContent = "El sobre se abrió, pero el navegador no pudo guardar el progreso para la próxima visita.";
  }
  entradaContrasena.value = "";
  actualizarSobre();
});
entradaContrasena.addEventListener("input", () => {
  entradaContrasena.removeAttribute("aria-invalid");
  feedbackSobre.textContent = "";
  feedbackSobre.classList.remove("is-error");
});
botonComprarRasca.addEventListener("click", comprarRasca);
botonesCorazones.forEach((boton) => {
  const canvas = boton.querySelector("canvas");
  let rascando = false;

  canvas.addEventListener("pointerdown", (evento) => {
    evento.preventDefault();
    rascando = true;
    canvas.setPointerCapture(evento.pointerId);
    const contexto = canvas.getContext("2d");
    const limites = canvas.getBoundingClientRect();
    contexto.globalCompositeOperation = "destination-out";
    contexto.lineWidth = 28;
    contexto.lineCap = "round";
    contexto.lineJoin = "round";
    contexto.beginPath();
    contexto.moveTo(
      ((evento.clientX - limites.left) / limites.width) * canvas.width,
      ((evento.clientY - limites.top) / limites.height) * canvas.height,
    );
    contexto.lineTo(
      ((evento.clientX - limites.left) / limites.width) * canvas.width,
      ((evento.clientY - limites.top) / limites.height) * canvas.height,
    );
    contexto.stroke();
  });
  canvas.addEventListener("pointermove", (evento) => {
    if (!rascando) return;
    const contexto = canvas.getContext("2d");
    const limites = canvas.getBoundingClientRect();
    contexto.lineTo(
      ((evento.clientX - limites.left) / limites.width) * canvas.width,
      ((evento.clientY - limites.top) / limites.height) * canvas.height,
    );
    contexto.stroke();
  });
  canvas.addEventListener("pointerup", () => {
    if (!rascando) return;
    rascando = false;
    if (porcentajeRascado(canvas) >= .38) {
      revelarCorazon(boton);
    } else {
      estadoRasca.textContent = "¡Seguí rascando ese corazón un poquito más!";
    }
  });
  canvas.addEventListener("pointercancel", () => {
    rascando = false;
  });
  boton.addEventListener("click", (evento) => {
    if (evento.detail === 0) revelarCorazon(boton);
  });
});
vasosCubilete.forEach((vaso) => {
  vaso.addEventListener("click", () => elegirVasoCubilete(vaso));
});
botonIniciarCubilete.addEventListener("click", iniciarCubilete);
formularioAcertijo.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const respuesta = entradaAcertijo.value.trim().toLowerCase();
  if (respuesta !== "yo") {
    estadoAcertijo.textContent = respuesta
      ? "No es esa, probá otra vez."
      : "Escribí tu respuesta para continuar.";
    estadoAcertijo.classList.remove("is-correct");
    estadoAcertijo.classList.add("is-incorrect");
    entradaAcertijo.setAttribute("aria-invalid", "true");
    entradaAcertijo.focus();
    return;
  }

  entradaAcertijo.readOnly = true;
  botonResponderAcertijo.disabled = true;
  entradaAcertijo.removeAttribute("aria-invalid");
  estadoAcertijo.textContent = "¡Correcto! 💗";
  estadoAcertijo.classList.remove("is-incorrect");
  estadoAcertijo.classList.add("is-correct");
  formularioComentario.hidden = false;
});
entradaAcertijo.addEventListener("input", () => {
  entradaAcertijo.removeAttribute("aria-invalid");
  estadoAcertijo.textContent = "";
  estadoAcertijo.classList.remove("is-correct", "is-incorrect");
});
sopaTablero.addEventListener("pointerdown", (evento) => {
  const celda = obtenerCelda(evento.target);
  if (!celda || (evento.pointerType === "mouse" && evento.button !== 0)) return;

  evento.preventDefault();
  inicioSeleccion = coordenadasDeCelda(celda);
  inicioSeleccionTeclado = null;
  arrastrando = true;
  idPunteroActivo = evento.pointerId;
  actualizarSeleccion(inicioSeleccion, inicioSeleccion);
  sopaTablero.setPointerCapture(evento.pointerId);
});
sopaTablero.addEventListener("pointermove", (evento) => {
  if (!arrastrando || evento.pointerId !== idPunteroActivo) return;
  const celda = obtenerCelda(document.elementFromPoint(evento.clientX, evento.clientY));
  if (celda && sopaTablero.contains(celda)) {
    actualizarSeleccion(inicioSeleccion, coordenadasDeCelda(celda));
  }
});
sopaTablero.addEventListener("pointerup", (evento) => {
  if (!arrastrando || evento.pointerId !== idPunteroActivo) return;
  arrastrando = false;
  idPunteroActivo = null;
  inicioSeleccion = null;
  comprobarSeleccion();
});
sopaTablero.addEventListener("pointercancel", (evento) => {
  if (evento.pointerId !== idPunteroActivo) return;
  arrastrando = false;
  idPunteroActivo = null;
  inicioSeleccion = null;
  limpiarSeleccion();
});
sopaTablero.addEventListener("keydown", (evento) => {
  const celda = obtenerCelda(evento.target);
  if (!celda) return;

  const movimientos = {
    ArrowUp: [-1, 0],
    ArrowDown: [1, 0],
    ArrowLeft: [0, -1],
    ArrowRight: [0, 1],
  };
  if (movimientos[evento.key]) {
    evento.preventDefault();
    moverFocoCelda(celda, ...movimientos[evento.key]);
    return;
  }

  if (evento.key === "Escape") {
    inicioSeleccionTeclado = null;
    limpiarSeleccion();
    return;
  }

  if (evento.key !== "Enter" && evento.key !== " ") return;
  evento.preventDefault();
  if (!inicioSeleccionTeclado) {
    inicioSeleccionTeclado = coordenadasDeCelda(celda);
    actualizarSeleccion(inicioSeleccionTeclado, inicioSeleccionTeclado);
    sopaEstado.textContent = "Elegí el final de la palabra con las flechas y presioná Enter.";
    return;
  }

  actualizarSeleccion(inicioSeleccionTeclado, coordenadasDeCelda(celda));
  inicioSeleccionTeclado = null;
  comprobarSeleccion();
});
entradaComentario.addEventListener("input", () => entradaComentario.setCustomValidity(""));
entradaDetectorMentiras.addEventListener("input", () => {
  entradaDetectorMentiras.setCustomValidity("");
  respuestaDetectorMentiras.hidden = true;
  respuestaDetectorMentiras.textContent = "";
});
formularioDetectorMentiras.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!entradaDetectorMentiras.value.trim()) {
    entradaDetectorMentiras.setCustomValidity("Escribí algo para consultar al detector.");
    entradaDetectorMentiras.reportValidity();
    return;
  }

  respuestaDetectorMentiras.textContent = Math.random() < 0.5
    ? "El detector dice: Sí."
    : "El detector dice: No.";
  respuestaDetectorMentiras.hidden = false;
});
formularioComentario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = entradaComentario.value.trim();
  if (!texto) {
    entradaComentario.setCustomValidity("Escribí un mensaje antes de guardarlo.");
    entradaComentario.reportValidity();
    return;
  }

  const comentarioAnterior = comentarios[mensajeActual.dia];
  comentarios[mensajeActual.dia] = texto;
  if (!guardarComentarios()) {
    if (comentarioAnterior === undefined) {
      delete comentarios[mensajeActual.dia];
    } else {
      comentarios[mensajeActual.dia] = comentarioAnterior;
    }
    return;
  }

  const puerta = calendario.querySelector(`[data-dia="${mensajeActual.dia}"]`);
  mostrarComentarioEnPuerta(puerta, mensajeActual.dia, texto);
  aviso.textContent = `Tu mensaje quedó guardado en el lugar del regalo del día ${mensajeActual.dia}.`;
  cerrarVentana();
});

cerrarModal.addEventListener("click", cerrarVentana);
botonCancion.addEventListener("click", alternarCancion);
regaloFinalBoton.addEventListener("click", () => {
  const abierto = regaloFinalBoton.getAttribute("aria-expanded") === "true";
  if (abierto) {
    regaloFinalBoton.setAttribute("aria-expanded", "false");
    regaloFinalBoton.classList.remove("is-open");
    regaloFinalContenido.hidden = true;
    regaloFinalCancion.pause();
    burbujaCancionFinal.textContent = "♫";
    return;
  }
  regaloFinalBoton.setAttribute("aria-expanded", "true");
  regaloFinalBoton.classList.add("is-open");
  regaloFinalContenido.hidden = false;
  regaloFinalCancion.currentTime = 0;
  const reproduccion = regaloFinalCancion.play();
  if (reproduccion) reproduccion.catch(() => {});
  actualizarLetraFinal();
});
function actualizarLetraFinal() {
  if (regaloFinalCancion.currentTime < LETRA_CANCION_FINAL[0][0]) {
    if (burbujaCancionFinal.textContent !== "♫") burbujaCancionFinal.textContent = "♫";
    return;
  }
  let actual = LETRA_CANCION_FINAL[0][1];
  LETRA_CANCION_FINAL.forEach(([segundo, texto]) => {
    if (regaloFinalCancion.currentTime >= segundo) actual = texto;
  });
  if (burbujaCancionFinal.textContent !== actual) {
    burbujaCancionFinal.textContent = actual;
    burbujaCancionFinal.classList.remove("is-changing");
    void burbujaCancionFinal.offsetWidth;
    burbujaCancionFinal.classList.add("is-changing");
  }
}
regaloFinalCancion.addEventListener("timeupdate", actualizarLetraFinal);
regaloFinalCancion.addEventListener("seeked", actualizarLetraFinal);
regaloFinalCancion.addEventListener("ended", () => {
  burbujaCancionFinal.textContent = "♫";
});
audioRegalo.addEventListener("play", actualizarControlCancion);
audioRegalo.addEventListener("pause", actualizarControlCancion);
audioRegalo.addEventListener("ended", actualizarControlCancion);
modal.addEventListener("close", () => {
  if (!estadoGuardadoCubilete?.completado) reiniciarCubilete();
  detenerCancion();
  detenerTemporizadorMemotest();
  if (temporizadorCartaFinal !== null) {
    window.clearTimeout(temporizadorCartaFinal);
    temporizadorCartaFinal = null;
  }
  experienciaFinal.hidden = true;
  regaloFinalEtapa.hidden = true;
  regaloFinalContenido.hidden = true;
  regaloFinalBoton.classList.remove("is-open");
  regaloFinalBoton.setAttribute("aria-expanded", "false");
  regaloFinalCancion.pause();
  regaloFinalCancion.currentTime = 0;
  burbujaCancionFinal.textContent = "♫";
  arbolFinal.classList.remove("is-illuminating");
  modal.classList.remove("is-final-day");
  if (temporizadorCierreDia18 !== null) {
    window.clearTimeout(temporizadorCierreDia18);
    temporizadorCierreDia18 = null;
  }
  modal.classList.remove("is-burning");
  cumplidosContenedor.classList.remove("is-burning");
  fuegoCumplidos.textContent = "";
});
modal.addEventListener("click", (evento) => {
  if (evento.target === modal) cerrarVentana();
});
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && modal.open) {
    evento.preventDefault();
    cerrarVentana();
  }
});
