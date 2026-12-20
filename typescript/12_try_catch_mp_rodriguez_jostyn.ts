console.log("Iniciando ventas de FOUNDSHOEZ");
try {
    const lectura: string = '{"modelo": "DC Stag", "cantidad": }';
    const datos = JSON.parse(lectura);
    console.log("Pedido leído:", datos);
} catch (error) {
    console.log("No se pudo leer el pedido:", error instanceof Error ? error.message : error);
} finally {
    console.log("Lectura del pedido finalizada");
}
function calcularStockRestante(stock: number, cantidad: number, reserva: number): number {
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        throw new Error("La cantidad debe ser un número entero mayor que cero");
    }
    if (stock - cantidad < reserva) {
        throw new Error("No hay suficientes pares para vender y mantener la reserva");
    }
    return stock - cantidad;
}
try {
    const restante: number = calcularStockRestante(10, 12, 2);
    console.log(`Stock restante: ${restante}`);
} catch (error) {
    console.log("Venta rechazada:", error instanceof Error ? error.message : error);
}
console.log("Sistema de ventas finalizado");
