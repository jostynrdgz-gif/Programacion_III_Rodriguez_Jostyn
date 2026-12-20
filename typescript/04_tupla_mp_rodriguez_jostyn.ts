type Ubicacion = [number, number];
const estante: Ubicacion = [2, 3];
const otroEstante: Ubicacion = [1, 4];
console.log("Fila del estante:", estante[0]);
console.log("Columna del estante:", estante[1]);
console.log("Otro estante:", otroEstante);
estante[0] = 3;
estante[1] = 2;
console.log("Ubicación actualizada:", estante, "Datos:", estante.length);

type RGB = [number, number, number];
const colorZapato: RGB = [20, 20, 20];
console.log("Color del zapato:", colorZapato);
console.log("Rojo:", colorZapato[0], "Verde:", colorZapato[1], "Azul:", colorZapato[2]);
const producto: [string, number] = ["Adidas Campus", 90];
console.log("Modelo:", producto[0], "Precio:", producto[1]);
producto[0] = "DC Stag";
producto[1] = 80;
console.log("Producto actualizado:", producto);
const totalCompra: number = 180;
const cantidadPares: number = 2;
const division: [number, string] = cantidadPares === 0
    ? [0, "No se puede dividir entre cero"]
    : [totalCompra / cantidadPares, "Exitoso"];
const [precioPorPar, estado] = division;
if (estado === "Exitoso") {
    console.log(`Precio por par: $${precioPorPar.toFixed(2)}`);
} else {
    console.log(estado);
}
