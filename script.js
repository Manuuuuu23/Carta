// ===== EDITA SOLO ESTE BLOQUE =====
const DATOS = {
  carta: ["Elizabeth:", "FELIZZZZZZ PUMPEEEEMESSS AMOR, es una buena forma de iniciar con mi primera carta virtual no?, JAJAJAJAJAJAJ en fin, un mes mas a tu lado y a diferencia de otros meses en este puedo decir que ya eres mi hermosa novia, mi hermosa mujer, mi hermosa niñaa, contigo he pasado por tanto, has sido la primera vez en tanto, y tenemos tantos lindos y bellos recuerdos tanto vividos como aun por vivir, y simplemente puedo confesarte no solo que te amo sino que el hecho de elegirte para mi es un hermoso privilegio que nunca quiero perder, aun me falta mucho que aprender y corregir pero quiero hacerlo a tu lado, contigo, prefiero morir contigo que vivir sin ti, en fin aun me quedan tantas cosas por decirte, pero simplemente puedo cerrar diciendote que me haces tanto bien y que te amo con todo de mi", "Espero nunca dudes de mi amor y de todo lo que me haces senitr y siempre provocaras en mi, pues si tuviera que hablar de felicidad sin duda alguna hablaria de ti", "Con amor y todo de si, Tu Manu"],
  voz: "assets/voz.mp3",
  fotos: ["assets/foto8.jpg", "assets/foto9.jpg", "assets/foto10.jpg"]
};
// ===== FIN =====
const $ = s => document.querySelector(s);
DATOS.carta.forEach(t => { const p = document.createElement("p"); p.textContent = t; $("#carta").append(p); });
$("#voz").src = DATOS.voz;
let n = 0;
const foto = $("#foto");
const mostrar = () => { foto.alt = "Foto " + (n + 1) + " (agrega " + DATOS.fotos[n] + ")"; foto.src = DATOS.fotos[n]; foto.style.opacity = 1; };
mostrar();
$("#otra").onclick = () => { foto.style.opacity = 0; n = (n + 1) % DATOS.fotos.length; setTimeout(mostrar, 600); };
$("#sobre").onclick = () => {
  $("#sobre").disabled = true; $("#sobre").classList.add("abierto");
  const espera = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 3000;
  setTimeout(() => { $("#intro").hidden = true; $("#contenido").hidden = false; scrollTo(0, 0); $("#carta").focus(); }, espera);
};
$("#fin").onclick = () => { $("#fin").hidden = true; $("#sorpresa").hidden = false; };

// Música de fondo
const fondo = new Audio("assets/fondo2.mp3");
fondo.loop = true;
fondo.volume = 0.3;
const voz = $("#voz");

$("#sobre").addEventListener("click", () => fondo.play().catch(() => {}));

voz.addEventListener("play", () => fondo.pause());
voz.addEventListener("pause", () => fondo.play().catch(() => {}));
