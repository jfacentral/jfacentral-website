"use strict";
// GitHub Pages no permite la cabecera frame-ancestors: bloqueo básico contra clickjacking.
if (window.top !== window.self) {
  document.documentElement.hidden = true;
}
document.documentElement.classList.add("con-js");

const boton = document.getElementById("menu-boton");
const menu = document.getElementById("menu");
if (boton && menu) {
  const cerrar = () => { menu.classList.remove("abierto"); boton.setAttribute("aria-expanded", "false"); };
  boton.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", String(abierto));
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) cerrar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });
}

// Próximo servicio en hora de Santo Domingo (UTC-4 todo el año).
// Cada entrada: día (0 = domingo), hora, minuto. Editar aquí cuando cambien los horarios.
const SERVICIOS = [
  { dia: 0, h: 9, m: 0 },
  { dia: 0, h: 12, m: 0 },
];
const salida = document.getElementById("proximo-servicio");
if (salida) {
  const ahora = new Date(Date.now() - 4 * 3600e3);
  const proximos = SERVICIOS.map((s) => {
    const f = new Date(ahora);
    f.setUTCDate(f.getUTCDate() + ((s.dia - f.getUTCDay() + 7) % 7));
    f.setUTCHours(s.h, s.m, 0, 0);
    if (f <= ahora) f.setUTCDate(f.getUTCDate() + 7);
    return f;
  }).sort((a, b) => a - b);
  salida.textContent = new Intl.DateTimeFormat("es-DO", {
    timeZone: "UTC", weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit",
  }).format(proximos[0]);
}

// El mapa de Google solo se carga si la persona lo pide (privacidad).
const cargar = document.getElementById("cargar-mapa");
if (cargar) {
  cargar.addEventListener("click", () => {
    const caja = document.getElementById("mapa");
    const marco = document.createElement("iframe");
    marco.title = "Mapa de la Iglesia Jesucristo Fuente de Amor Central";
    marco.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups");
    marco.referrerPolicy = "no-referrer";
    marco.src = "https://www.google.com/maps?q=18.4576496,-69.9496085&z=17&hl=es&output=embed";
    caja.replaceChildren(marco);
    caja.classList.add("activo");
  });
}
