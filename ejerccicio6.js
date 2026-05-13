// Turno mañana (5 estudiantes)
let sumaMañana = 0;

for (let i = 0; i < 5; i++) {
  let edad = parseInt(prompt("Ingresa la edad del estudiante (mañana):"));
  sumaMañana += edad;
}

let promedioManana = sumaMañana / 5;


// Turno tarde (6 estudiantes)
let sumaTarde = 0;

for (let i = 0; i < 6; i++) {
  let edad = parseInt(prompt("Ingresa la edad del estudiante (tarde):"));
  sumaTarde += edad;
}

let promedioTarde = sumaTarde / 6;


// Turno noche (11 estudiantes)
let sumaNoche = 0;

for (let i = 0; i < 11; i++) {
  let edad = parseInt(prompt("Ingresa la edad del estudiante (noche):"));
  sumaNoche += edad;
}

let promedioNoche = sumaNoche / 11;


// Mostrar promedios
console.log("Promedio mañana:", promedioManana);
console.log("Promedio tarde:", promedioTarde);
console.log("Promedio noche:", promedioNoche);


// Comparar cuál es mayor
if (promedioManana > promedioTarde && promedioManana > promedioNoche) {
  console.log("El turno mañana tiene el mayor promedio");
} else if (promedioTarde > promedioManana && promedioTarde > promedioNoche) {
  console.log("El turno tarde tiene el mayor promedio");
} else {
  console.log("El turno noche tiene el mayor promedio");
}