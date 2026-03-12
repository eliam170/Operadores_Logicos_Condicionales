let edad = parseInt(prompt("Ingrese su edad:"));
let estudiante = prompt("¿Es estudiante? (si/no)");

let precio;

if (edad < 12) {
    precio = 5000;
} else if (edad >= 12 && edad <= 18) {
    precio = 8000;
} else {
    precio = 10000;
}

if (estudiante.toLowerCase() === "si") {
    precio = precio * 0.8; // 20% de descuento
}

console.log("El valor de la entrada es: " + precio);