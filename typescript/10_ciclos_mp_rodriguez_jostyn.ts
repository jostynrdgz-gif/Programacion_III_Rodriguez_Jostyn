const pedidos: number[] = [2, -1, 4, 0, 8, 3, 10, -5, 1];
let stock: number = 15;
let vendidos: number = 0;
let pedidosAceptados: number = 0;
let sinStock: number = 0;
let invalidos: number = 0;
for (const cantidad of pedidos) {
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        invalidos++;
        console.log(`Cantidad inválida: ${cantidad}`);
    } else if (cantidad <= stock) {
        stock -= cantidad;
        vendidos += cantidad;
        pedidosAceptados++;
        console.log(`Venta de ${cantidad} pares. Stock restante: ${stock}`);
    } else {
        sinStock++;
        console.log(`No hay stock para ${cantidad} pares`);
    }
}
console.log(`Pedidos aceptados: ${pedidosAceptados}`);
console.log(`Pedidos sin stock: ${sinStock}`);
console.log(`Pedidos inválidos: ${invalidos}`);
console.log(`Pares vendidos: ${vendidos}, stock final: ${stock}`);
