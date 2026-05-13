//declaracion de variables
//let para datos que cambien
//const los datos fijo
//var datos que cambian

var Num1 = 40;
var Num1 = 50;
var Sueldo = 500000;
let Nombre = "Daniel";


console.log ("Buenos dias aprendices");
console.log(Num1);
console.log(Num2);
document.write("El resultado de la suma es:"+Num1+Num2);

console.log (Nombre);
console.log (Sueldo);

//tipos de datos
console.log(typeof Nombre);
console.log(typeof Sueldo);
console.log(typeof Num1);

//diferencia entre var y let
if(true){
    var nombre = "Juan";
}
console.log(Nombre);

if (true){
    let nombre = "Juan";

}
console.log(nombre);
//conversion de string a numeros
let numero1 = "50";
let numero1 = "60";
let sueldo = "500.000";
suma1 = parseInt(numero1);
Suma2 = parseInt(numero2);
suel = parseFloat(sueldo);

suma = suma1 + suma2;
console.log("Resultado de la suma es: ",suma);
console.log("Sueldo de cadena a real :",suel.toLocaleString());
