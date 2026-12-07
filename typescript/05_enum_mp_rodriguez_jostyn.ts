enum Categoria {
    Skate = "Skate",
    Casual = "Casual",
    Deportivo = "Deportivo"
}
enum EstadoPedido {
    Pendiente = 1,
    Pagado,
    Entregado
}
const categoria: Categoria = Categoria.Skate;
const estado: EstadoPedido = EstadoPedido.Pagado;
console.log(`FOUNDSHOEZ - Categoría: ${categoria}`);
console.log(`Estado del pedido: ${EstadoPedido[estado]}`);
type IdPedido = number | string;
const id1: IdPedido = 101;
const id2: IdPedido = "FS-102";
console.log("Pedidos:", id1, id2);
type ResultadoPago = "Exitoso" | "Error";
const pago: ResultadoPago = "Exitoso";
type Entrega = "Retiro en tienda" | "Envío a domicilio";
const entrega: Entrega = "Envío a domicilio";
type Talla = 38 | 39 | 40 | 41 | 42;
const talla: Talla = 40;
const precio: number = 90;
const costoEnvio: number = entrega === "Envío a domicilio" ? 5 : 0;
console.log(`Pago: ${pago}, talla: ${talla}, entrega: ${entrega}`);
console.log(`Total del pedido: $${(precio + costoEnvio).toFixed(2)}`);
