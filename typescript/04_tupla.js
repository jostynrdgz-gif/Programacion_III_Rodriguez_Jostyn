"use strict";
const punto = [10, 20];
console.log(`Punto: `, punto);
const otraCoordenada = [30, 40];
console.log(`Otra coordenada: `, otraCoordenada);
// Accediendo a elementos de la tupla
console.log(`X: `, punto[0]);
console.log(`Y: `, punto[1]);
//modificando elementos de la tupla
punto[0] = 15;
punto[1] = 25;
console.log(`Punto modificado: `, punto);
//longitud de la tupla
console.log(`Longitud de la tupla: `, punto.length);
const color = [255, 0, 0];
console.log(`Color RGB: `, color);
// Accediendo a elementos de la tupla
console.log(`Rojo: `, color[0]);
console.log(`Verde: `, color[1]);
console.log(`Azul: `, color[2]);
const a = ["Edad", 30];
console.log("Tupla a: ", a);
//accediendo a elementos de la tupla
console.log("Etiqueta: ", a[0]);
console.log("Valor: ", a[1]);
// Modificando elementos de la tupla
a[0] = "Altura";
a[1] = 180;
console.log("Tupla a modificada: ", a);
const numeroA = 10;
const numeroB = 20;
const divisionResultado = numeroB === 0
    ? [0, "Error: División por cero"]
    : [numeroA / numeroB, "exitoso"];
console.log("Resultado de la división: ", divisionResultado);
const [resultado, estado] = divisionResultado;
if (estado === "exitoso") {
    console.log("resultado de la division:", resultado);
}
console.log("Resultado de la división: ", divisionResultado);
