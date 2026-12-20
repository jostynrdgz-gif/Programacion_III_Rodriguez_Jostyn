let datoProducto: any = "Adidas Campus";
console.log("Modelo recibido:", datoProducto);
datoProducto = 90;
console.log("Precio recibido:", datoProducto);
datoProducto = true;
console.log("Disponibilidad recibida:", datoProducto);
datoProducto = null;
console.log("Dato vacío:", datoProducto);
const precioSinValidar: any = "90";
const envio: number = 5;
console.log("Resultado sin convertir:", precioSinValidar + envio);
const precioRecibido: unknown = "90";
if (typeof precioRecibido === "string") {
    const precio: number = Number(precioRecibido);
    if (precioRecibido.trim() !== "" && Number.isFinite(precio) && precio >= 0) {
        console.log(`Total validado: $${(precio + envio).toFixed(2)}`);
    } else {
        console.log("Precio inválido");
    }
}
function detenerVenta(mensaje: string): never {
    throw new Error(mensaje);
}
const stock: number = 2;
const cantidad: number = 3;
try {
    if (cantidad > stock) {
        detenerVenta("No hay suficientes pares para completar la venta");
    }
    console.log("Venta autorizada");
} catch (error) {
    console.log(error instanceof Error ? error.message : "Error en la venta");
}
