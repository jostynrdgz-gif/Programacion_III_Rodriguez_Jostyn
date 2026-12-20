function calcularSubtotal(precio: number, cantidad: number): number {
    return precio * cantidad;
}
const subtotal: number = calcularSubtotal(90, 2);
console.log(`Subtotal: $${subtotal.toFixed(2)}`);

function calcularTotal(subtotal: number, descuento: number, envio: number): number {
    return subtotal * (1 - descuento) + envio;
}
const total: number = calcularTotal(subtotal, 0.10, 5);
console.log(`Total con 10% de descuento y envío: $${total.toFixed(2)}`);

function puedeVender(stock: number, cantidad: number, reserva: number, pago: number, total: number): boolean {
    return Number.isInteger(cantidad) && cantidad > 0 && stock - cantidad >= reserva && pago >= total;
}
console.log(`¿Venta autorizada? ${puedeVender(10, 2, 1, 200, total) ? "Sí" : "No"}`);

function calcularBalance(ingresos: number, gastos: number, dias: number): {
    balanceDiario: number;
    balanceTotal: number;
    ganancia: boolean;
    observacion: string;
} {
    const balanceDiario: number = ingresos - gastos;
    const balanceTotal: number = balanceDiario * dias;
    const ganancia: boolean = balanceTotal > 0;
    const observacion: string = balanceTotal > 0 ? "La tienda tiene ganancias" : balanceTotal < 0 ? "La tienda tiene pérdidas" : "Ingresos y gastos iguales";
    return { balanceDiario, balanceTotal, ganancia, observacion };
}
const balance = calcularBalance(500, 300, 5);
console.log(balance);

interface EstadoVenta {
    stock: number;
    cantidad: number;
    reserva: number;
    pago: number;
    total: number;
}
function evaluarVenta(venta: EstadoVenta): string {
    const { stock, cantidad, reserva, pago, total } = venta;
    const autorizada: boolean = puedeVender(stock, cantidad, reserva, pago, total);
    return autorizada ? "Venta lista para entregar" : "Revisar cantidad, stock o pago";
}
const ventaActual: EstadoVenta = { stock: 10, cantidad: 2, reserva: 1, pago: 200, total };
console.log(evaluarVenta(ventaActual));
