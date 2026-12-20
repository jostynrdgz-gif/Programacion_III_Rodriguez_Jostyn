"use strict";
const estante = [2, 3];
const otroEstante = [1, 4];
console.log("Fila del estante:", estante[0]);
console.log("Columna del estante:", estante[1]);
console.log("Otro estante:", otroEstante);
estante[0] = 3;
estante[1] = 2;
console.log("Ubicación actualizada:", estante, "Datos:", estante.length);
const colorZapato = [20, 20, 20];
console.log("Color del zapato:", colorZapato);
console.log("Rojo:", colorZapato[0], "Verde:", colorZapato[1], "Azul:", colorZapato[2]);
const producto = ["Adidas Campus", 90];
console.log("Modelo:", producto[0], "Precio:", producto[1]);
producto[0] = "DC Stag";
producto[1] = 80;
console.log("Producto actualizado:", producto);
const totalCompra = 180;
const cantidadPares = 2;
const division = cantidadPares === 0
    ? [0, "No se puede dividir entre cero"]
    : [totalCompra / cantidadPares, "Exitoso"];
const [precioPorPar, estado] = division;
if (estado === "Exitoso") {
    console.log(`Precio por par: $${precioPorPar.toFixed(2)}`);
}
else {
    console.log(estado);
}
