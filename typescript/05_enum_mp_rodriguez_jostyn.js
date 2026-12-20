"use strict";
var Categoria;
(function (Categoria) {
    Categoria["Skate"] = "Skate";
    Categoria["Casual"] = "Casual";
    Categoria["Deportivo"] = "Deportivo";
})(Categoria || (Categoria = {}));
var EstadoPedido;
(function (EstadoPedido) {
    EstadoPedido[EstadoPedido["Pendiente"] = 1] = "Pendiente";
    EstadoPedido[EstadoPedido["Pagado"] = 2] = "Pagado";
    EstadoPedido[EstadoPedido["Entregado"] = 3] = "Entregado";
})(EstadoPedido || (EstadoPedido = {}));
const categoria = Categoria.Skate;
const estado = EstadoPedido.Pagado;
console.log(`FOUNDSHOEZ - Categoría: ${categoria}`);
console.log(`Estado del pedido: ${EstadoPedido[estado]}`);
const id1 = 101;
const id2 = "FS-102";
console.log("Pedidos:", id1, id2);
const pago = "Exitoso";
const entrega = "Envío a domicilio";
const talla = 40;
const precio = 90;
const costoEnvio = entrega === "Envío a domicilio" ? 5 : 0;
console.log(`Pago: ${pago}, talla: ${talla}, entrega: ${entrega}`);
console.log(`Total del pedido: $${(precio + costoEnvio).toFixed(2)}`);
