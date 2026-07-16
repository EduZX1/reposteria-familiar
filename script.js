const menuBoton = document.getElementById("menuBoton");
const menu = document.getElementById("menu");
const botonPrueba = document.getElementById("botonPrueba");
const mensajePrueba = document.getElementById("mensajePrueba");
const anio = document.getElementById("anio");

anio.textContent = new Date().getFullYear();

menuBoton.addEventListener("click", () => {
  menu.classList.toggle("abierto");
});

menu.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menu.classList.remove("abierto");
  });
});

botonPrueba.addEventListener("click", () => {
  mensajePrueba.textContent = "¡La página está funcionando correctamente! 🎉";
});
