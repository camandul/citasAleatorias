const boton = document.querySelector("button"); /* Botón que me permitirá cargar una cita */

/* Valores de referencia a modificar */
const refeAutor = document.getElementById("autor");
const refeCita = document.getElementById("cita");

/* Función de selección del indice aleatorio (en el arreglo de citas) */
function generarEnteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}

/* Función para cambiar la cita */
function cambiarCita(indice) {
  refeCita.innerText = `"${citas[indice].texto}"`;
  refeAutor.innerText = citas[indice].autor;
}

/* Es aplicada por fuera ya que cuando el usuario carga la aplicación lo que yo deseo es que este vea
una cita inmediatamente */
let indiceAleatorio = generarEnteroAleatorio(0, citas.length);
cambiarCita(indiceAleatorio);

/* Y se aplica de igual forma la obtención de un nuevo indice y asignación de valores una vez ocurre el 
evento de click, al botón de generar cita */
boton.addEventListener("click", () => {
  let indiceAleatorio = generarEnteroAleatorio(0, citas.length);
  cambiarCita(indiceAleatorio);
});
