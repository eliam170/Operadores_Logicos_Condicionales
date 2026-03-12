let usuario = prompt("Ingrese el nombre de usuario:");
let contraseña = prompt("Ingrese la contraseña:");

if (usuario === "admin" && contraseña === "1234") {
    console.log("Acceso permitido");
} else {
    console.log("Acceso denegado");
}