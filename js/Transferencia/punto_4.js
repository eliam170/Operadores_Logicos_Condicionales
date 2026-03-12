let saldo = parseFloat(prompt("ingrese su saldo actual:"))
let menu= prompt("\n 1.consultar saldo \n 2.retirar dinero \n 3.depositar dinero \n 4.salir")
switch (menu) {
    case "1":
        console.log("su saldo es de $" + saldo.toFixed(2))
        break;
    case "2":
        console.log("cuanto dinero desea retirar?")
        break;
    case "3":
        console.log("cuanto dinero desea depositar?")
        break;
    case "4":
        console.log("gracias por usar el cajero")
        break;
    default:
        console.log("opcion no valida")
}

