// Atajo para buscar un elemento por su id
const $ = (id) => document.getElementById(id);
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ========== 1. DATOS (tomados del CV) ==========
const experiencia = [
  { cargo: "Asistente de sistemas", lugar: "Consultancy SC, mar 2026 a sep 2026", tareas: [
    "Soporte técnico remoto con AnyDesk y TeamViewer: software, accesos y conectividad.",
    "Altas, modificaciones y bajas de usuarios y cuentas de correo corporativo.",
    "Flujos automatizados con Power Automate.",
    "Dashboards y reportes en Power BI y Excel.",
    "Documentación y procedimientos técnicos del área." ] },
  { cargo: "Técnico de mantenimiento HVAC", lugar: "Kimberly Clark, ene 2026 a mar 2026", tareas: [
    "Mantenimiento preventivo y correctivo de UMA, Chiller, Multi V (VRF) y Mini Split.",
    "Diagnóstico de fallas eléctricas y reemplazo de contactores, relés y protectores térmicos.",
    "Detección y reparación de fugas, carga y control de presión de refrigerante.",
    "Evaluación de sensores, termostatos, válvulas de expansión y actuadores." ] },
  { cargo: "Técnico electrónico", lugar: "TEPREN S.A.C., jun 2022 a jun 2025", tareas: [
    "Planos eléctricos, diagramas de lazo y listas de señales en AutoCAD y EPLAN.",
    "Calibración de instrumentos de temperatura, nivel, presión y caudal.",
    "Programación de PLC e implementación de sistemas HMI y SCADA.",
    "Pruebas FAT/SAT, comisionado y puesta en marcha en campo." ] },
  { cargo: "Practicante de técnico electrónico", lugar: "Pegaso Trade, feb 2022 a may 2022", tareas: [
    "Diagnóstico de fallas electrónicas y electromecánicas en maquinaria CNC.",
    "Cableado de circuitos de control y potencia en tableros industriales.",
    "Apoyo en puesta en marcha, pruebas y mantenimiento preventivo." ] }
];

const certificados = [
  { lugar: "Cisco Networking Academy", cursos: ["Soporte y seguridad de red", "Computer Hardware Basics"] },
  { lugar: "Edutin Academy", cursos: ["Power BI", "Análisis de datos"] },
  { lugar: "Alison", cursos: ["Análisis de datos fundamental usando Power BI", "Introducción al análisis de datos con Microsoft Power BI", "Diploma en Microsoft Power BI para principiantes", "Domina el análisis de datos con Microsoft Excel: fórmulas y tablas dinámicas", "Conceptos básicos del análisis de datos en Excel"] },
  { lugar: "Elevate Perú", cursos: ["Diplomado en gestión integral del mantenimiento y confiabilidad, ISO 14224"] },
  { lugar: "ROCC Ingenieros", cursos: ["Webinar: control de PTRA con PLC y TIA Portal, con prácticas en Factory I/O"] },
  { lugar: "Escuela de Refrigeración del Perú", cursos: ["Taller de instalación y mantenimiento de aire acondicionado"] }
];

const habilidades = [
  { nombre: "Soporte remoto", detalle: "AnyDesk y TeamViewer", area: "Soporte y sistemas" },
  { nombre: "Mesa de ayuda", detalle: "Atención y seguimiento de tickets", area: "Soporte y sistemas" },
  { nombre: "Gestión de usuarios", detalle: "Altas, bajas y modificaciones", area: "Soporte y sistemas" },
  { nombre: "Microsoft 365 y Google Workspace", detalle: "Administración básica de correo", area: "Soporte y sistemas" },
  { nombre: "Documentación técnica", detalle: "Informes de gestión", area: "Soporte y sistemas" },
  { nombre: "Power BI", detalle: "Nivel básico", area: "Datos y automatización" },
  { nombre: "Power Automate", detalle: "Nivel básico", area: "Datos y automatización" },
  { nombre: "Excel", detalle: "Nivel intermedio", area: "Datos y automatización" },
  { nombre: "PLC", detalle: "Lógica de control", area: "Automatización industrial" },
  { nombre: "TIA Portal", detalle: "Programación de PLC", area: "Automatización industrial" },
  { nombre: "SCADA", detalle: "Supervisión de procesos", area: "Automatización industrial" },
  { nombre: "AutoCAD y EPLAN", detalle: "Planos eléctricos", area: "Automatización industrial" },
  { nombre: "SolidWorks", detalle: "Nivel básico", area: "Automatización industrial" },
  { nombre: "Calibración", detalle: "Instrumentos de medición", area: "Automatización industrial" },
  { nombre: "Lazos de control", detalle: "Señales analógicas y digitales", area: "Automatización industrial" }
];

// Convierte una lista de datos en bloques que se abren con un clic
function crearDesplegable(titulo, subtitulo, puntos, abierto) {
  return `<details ${abierto ? "open" : ""}>
    <summary>${titulo}<span>${subtitulo}</span></summary>
    <ul>${puntos.map((punto) => `<li>${punto}</li>`).join("")}</ul>
  </details>`;
}
$("experiencia").innerHTML = experiencia
  .map((e, i) => crearDesplegable(e.cargo, e.lugar, e.tareas, i === 0)).join("");
$("certificados").innerHTML = certificados
  .map((c) => crearDesplegable(c.lugar, c.cursos.length === 1 ? "1 certificado" : `${c.cursos.length} certificados`, c.cursos, false)).join("");

// ========== 2. MODO OSCURO ==========
function aplicarTema(tema) {
  document.documentElement.dataset.theme = tema;
  $("boton-tema").textContent = tema === "dark" ? "Modo claro" : "Modo oscuro";
}
aplicarTema(document.documentElement.dataset.theme);
$("boton-tema").addEventListener("click", () => {
  const nuevo = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  aplicarTema(nuevo);
  try { localStorage.setItem("tema", nuevo); } catch (error) { /* sin almacenamiento */ }
});

// ========== 3. MENÚ ==========
function abrirMenu(abierto) {
  $("menu").classList.toggle("abierto", abierto);
  $("boton-menu").setAttribute("aria-expanded", abierto);
}
$("boton-menu").addEventListener("click", () => abrirMenu(!$("menu").classList.contains("abierto")));
$("menu").addEventListener("click", () => abrirMenu(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") abrirMenu(false); });

// Marca en el menú la sección que se está viendo
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    document.querySelectorAll("#menu a").forEach((enlace) =>
      enlace.classList.toggle("activo", enlace.hash === "#" + entrada.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach((seccion) => observador.observe(seccion));

// ========== 4. TERMOSTATO ==========
const MINIMO = 16, MAXIMO = 30;
const FRIO = [27, 88, 168], TEMPLADO = [28, 112, 116], CALOR = [184, 66, 24];
let ambiente = 24;       // temperatura actual del ambiente
let objetivo = 20;       // temperatura que elige el usuario
let giroVentilador = 0;

const anguloDe = (grados) => -135 + (grados - MINIMO) / (MAXIMO - MINIMO) * 270;
const mezclar = (a, b, t) => a.map((valor, i) => Math.round(valor + (b[i] - valor) * t));

let lineas = "";
for (let g = MINIMO; g <= MAXIMO; g += 0.5) {
  lineas += `<line data-grados="${g}" x1="160" y1="38" x2="160" y2="22" transform="rotate(${anguloDe(g)} 160 160)"/>`;
}
$("marcas").innerHTML = lineas;

function cambiarObjetivo(grados) {
  objetivo = Math.min(MAXIMO, Math.max(MINIMO, Math.round(grados)));
  $("temperatura").value = objetivo;
  $("texto-objetivo").textContent = objetivo + "°";
  document.querySelectorAll("#marcas line").forEach((linea) =>
    linea.classList.toggle("encendida", Number(linea.dataset.grados) <= objetivo));
  const radianes = (anguloDe(objetivo) - 90) * Math.PI / 180;
  $("perilla").setAttribute("cx", 160 + 88 * Math.cos(radianes));
  $("perilla").setAttribute("cy", 160 + 88 * Math.sin(radianes));
  const t = (objetivo - MINIMO) / (MAXIMO - MINIMO);
  const color = t < 0.5 ? mezclar(FRIO, TEMPLADO, t * 2) : mezclar(TEMPLADO, CALOR, t * 2 - 1);
  document.documentElement.style.setProperty("--clima", `rgb(${color})`);
  mostrarClima();
}
function mostrarClima() {
  const diferencia = objetivo - ambiente;
  let texto = "Temperatura alcanzada";
  if (diferencia < -0.2) texto = "Enfriando";
  if (diferencia > 0.2) texto = "Calentando";
  $("estado-clima").textContent = `${texto}. Ambiente: ${ambiente.toFixed(1)} °C`;
}
$("temperatura").addEventListener("input", (e) => cambiarObjetivo(Number(e.target.value)));

// También se puede girar el dial arrastrando
function girarDial(e) {
  const caja = $("dial").getBoundingClientRect();
  const escala = 320 / caja.width;
  const x = (e.clientX - caja.left) * escala - 160;
  const y = (e.clientY - caja.top) * escala - 160;
  const angulo = Math.atan2(x, -y) * 180 / Math.PI;
  cambiarObjetivo(MINIMO + (Math.max(-135, Math.min(135, angulo)) + 135) / 270 * (MAXIMO - MINIMO));
}
$("dial").addEventListener("pointerdown", (e) => { $("dial").setPointerCapture(e.pointerId); girarDial(e); });
$("dial").addEventListener("pointermove", (e) => { if (e.buttons) girarDial(e); });

// Cada medio segundo el ambiente se acerca al objetivo
setInterval(() => {
  const diferencia = objetivo - ambiente;
  if (Math.abs(diferencia) < 0.05) return;
  ambiente += Math.sign(diferencia) * Math.min(0.1, Math.abs(diferencia));
  mostrarClima();
}, 500);
cambiarObjetivo(objetivo);

// ========== 5. HABILIDADES: FILTRO Y BÚSQUEDA ==========
const areas = ["Todas", ...new Set(habilidades.map((h) => h.area))];
let areaActiva = "Todas";
// Quita tildes y mayúsculas para comparar
const normalizar = (texto) => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

$("filtros").innerHTML = areas
  .map((area) => `<button type="button" data-area="${area}" aria-pressed="${area === areaActiva}">${area}</button>`).join("");

function mostrarHabilidades() {
  const texto = normalizar($("buscar").value.trim());
  const visibles = habilidades.filter((h) =>
    (areaActiva === "Todas" || h.area === areaActiva) && normalizar(h.nombre + " " + h.detalle).includes(texto));
  $("lista-habilidades").innerHTML = visibles.map((h) => `<li>${h.nombre}<span>${h.detalle}</span></li>`).join("");
  $("conteo").textContent = visibles.length
    ? `${visibles.length} de ${habilidades.length} habilidades`
    : "Ninguna habilidad coincide. Prueba con otra palabra o elige Todas.";
}
$("filtros").addEventListener("click", (e) => {
  const boton = e.target.closest("button");
  if (!boton) return;
  areaActiva = boton.dataset.area;
  document.querySelectorAll("#filtros button").forEach((b) => b.setAttribute("aria-pressed", b === boton));
  mostrarHabilidades();
});
$("buscar").addEventListener("input", mostrarHabilidades);
mostrarHabilidades();

// ========== 6. SIMULADOR DE BOMBA ==========
let bombaEncendida = false, fallaTermica = false, giroBomba = 0, avanceFlujo = 0;

function mostrarBomba() {
  $("texto-frecuencia").textContent = $("frecuencia").value + " Hz";
  $("flujo").classList.toggle("abierto", bombaEncendida);
  $("falla").setAttribute("aria-pressed", fallaTermica);
  $("falla").textContent = fallaTermica ? "Quitar falla térmica" : "Simular falla térmica";
  $("marcha").disabled = fallaTermica;
  if (fallaTermica) $("estado-bomba").textContent = "Detenida por falla térmica. Quita la falla para volver a arrancar.";
  else if (bombaEncendida) $("estado-bomba").textContent = `En marcha a ${$("frecuencia").value} Hz`;
  else $("estado-bomba").textContent = "Detenida. Pulsa Marcha.";
}
$("marcha").addEventListener("click", () => { if (!fallaTermica) bombaEncendida = true; mostrarBomba(); });
$("parada").addEventListener("click", () => { bombaEncendida = false; mostrarBomba(); });
$("falla").addEventListener("click", () => {
  fallaTermica = !fallaTermica;
  if (fallaTermica) bombaEncendida = false;
  mostrarBomba();
});
$("frecuencia").addEventListener("input", mostrarBomba);
mostrarBomba();

// ========== 7. CONVERSOR DE 4 A 20 mA ==========
function convertirSenal() {
  const corriente = Number($("corriente").value);
  const minimo = Number($("rango-min").value);
  const maximo = Number($("rango-max").value);
  // Regla de tres: 4 mA es el mínimo y 20 mA es el máximo
  const valor = minimo + (corriente - 4) / 16 * (maximo - minimo);
  $("texto-corriente").textContent = corriente.toFixed(1) + " mA";
  const fuera = corriente < 4 || corriente > 20;
  $("valor-senal").textContent = fuera ? "Sin lectura" : `${valor.toFixed(1)} ${$("unidad").value}`;
  if (corriente < 4) $("estado-senal").textContent = "Señal baja: posible cable abierto.";
  else if (corriente > 20) $("estado-senal").textContent = "Señal alta: sensor fuera de rango.";
  else $("estado-senal").textContent = "Señal dentro del rango.";
}
["corriente", "rango-min", "rango-max", "unidad"].forEach((id) => $(id).addEventListener("input", convertirSenal));
convertirSenal();

// ========== 8. JUEGO: CANAL CON FALLA ==========
let canalMalo = 0, rondaTerminada = false;

function nuevaRonda() {
  canalMalo = Math.floor(Math.random() * 6);
  rondaTerminada = false;
  let botones = "";
  for (let i = 0; i < 6; i++) {
    let lectura = 4.5 + Math.random() * 15;                                  // señal sana
    if (i === canalMalo) lectura = Math.random() < 0.5 ? Math.random() * 3 : 20.8 + Math.random() * 1.5;
    botones += `<button type="button" data-canal="${i}">Canal ${i + 1}<b>${lectura.toFixed(1)} mA</b></button>`;
  }
  $("canales").innerHTML = botones;
  $("estado-juego").textContent = "";
}
$("canales").addEventListener("click", (e) => {
  const boton = e.target.closest("button");
  if (!boton || rondaTerminada) return;
  const canal = Number(boton.dataset.canal);
  if (canal === canalMalo) {
    rondaTerminada = true;
    boton.classList.add("correcto");
    $("estado-juego").textContent = `Correcto: el canal ${canal + 1} está fuera de rango.`;
  } else {
    boton.classList.add("incorrecto");
    $("estado-juego").textContent = `El canal ${canal + 1} está sano. Sigue buscando.`;
  }
});
$("nueva-ronda").addEventListener("click", nuevaRonda);
nuevaRonda();

// ========== 9. ANIMACIÓN DEL VENTILADOR Y LA BOMBA ==========
function animar() {
  const diferencia = Math.abs(objetivo - ambiente);
  if (diferencia > 0.05) {
    giroVentilador += 2 + diferencia;
    $("ventilador").style.transform = `rotate(${giroVentilador}deg)`;
  }
  if (bombaEncendida) {
    const velocidad = Number($("frecuencia").value) / 10;
    giroBomba += velocidad;
    avanceFlujo -= velocidad / 3;
    $("rotor").style.transform = `rotate(${giroBomba}deg)`;
    $("flujo").style.strokeDashoffset = avanceFlujo;
  }
  requestAnimationFrame(animar);
}
if (!sinMovimiento) animar();

// ========== 10. CONTACTO ==========
const CORREO = "jonaaaolivares01@gmail.com";

$("copiar").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CORREO);
    $("copiar").textContent = "Correo copiado";
  } catch (error) {
    $("copiar").textContent = "Selecciona el correo y cópialo";
  }
  setTimeout(() => { $("copiar").textContent = "Copiar correo"; }, 2500);
});

const reglas = {
  nombre: (v) => v.length >= 2 ? "" : "Escribe tu nombre.",
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Escribe un correo como nombre@empresa.com.",
  mensaje: (v) => v.length >= 10 ? "" : "Escribe al menos 10 caracteres."
};
function validar(campo) {
  const error = reglas[campo]($(campo).value.trim());
  $("error-" + campo).textContent = error;
  $(campo).setAttribute("aria-invalid", error !== "");
  return error === "";
}
Object.keys(reglas).forEach((campo) => $(campo).addEventListener("blur", () => { if ($(campo).value) validar(campo); }));

$("formulario").addEventListener("submit", (e) => {
  e.preventDefault();
  const malos = Object.keys(reglas).filter((campo) => !validar(campo));
  if (malos.length) { $(malos[0]).focus(); return; }
  const asunto = encodeURIComponent("Contacto desde tu portafolio");
  const cuerpo = encodeURIComponent(
    `Nombre: ${$("nombre").value}\nCorreo: ${$("email").value}\n\n${$("mensaje").value}`);
  window.location.href = `mailto:${CORREO}?subject=${asunto}&body=${cuerpo}`;
  $("estado-formulario").textContent = "Se abrirá tu programa de correo con el mensaje listo para enviar.";
});
