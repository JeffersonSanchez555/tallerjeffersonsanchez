let Nombre = prompt("Ingresar el nombre del empleado");
let Edad = prompt("Ingresar la edad del empleado");
let Estatura = prompt("Ingresar estatura del empleado");
let Sueldo = prompt("Ingresar el sueldo del empleado");
let Horas = prompt(parseInt("Ingresar el numero de horas extras"));

console.log(Nombre,Edad,Estatura,Sueldo.toLocaleString());

if (Edad >= 18){
    document.write("Eres mayor de edad");
}else{
    alert("Eres menor de edad");
}
if(Estatura < 1.70)
    {
        console.log("Estatura baja");
    }
else if(Estatura >=1.70 && Estatura<=1.83)
    {
        console.log("Estatura mediana");
    }
else if(Estatura >=1.84 && Estatura<=1.90){
    console.log("Estatura alta");
} 
valorextras = Horas * 20000;

NuevoSueldo = Sueldo + valorextras;
console.log("El valor de nuevo sueldo es: ",NuevoSueldo);