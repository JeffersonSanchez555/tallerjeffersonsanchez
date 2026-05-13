// Pedir datos
let vehiculo = prompt("Ingrese el tipo de vehículo (coche, moto, autobus):");
let kms = parseFloat(prompt("Ingrese los kms recorridos:"));
let litros = parseFloat(prompt("Ingrese los litros consumidos:"));

let precio_km = 0;

// Condición para el precio por km
if (vehiculo === "coche") {
    precio_km = 0.10;
} else if (vehiculo === "moto") {
    precio_km = 0.20;
} else if (vehiculo === "autobus") {
    precio_km = 0.50;
} else {
    alert("Vehículo no válido");
}

// Calcular total base
let total = kms * precio_km;

// Sumar extra por litros
if (litros >= 0 && litros <= 100) {
    total = total + 1;
} else if (litros > 100) {
    total = total + 2;
}

// Mostrar resultado
alert("El total a pagar es: " + total);