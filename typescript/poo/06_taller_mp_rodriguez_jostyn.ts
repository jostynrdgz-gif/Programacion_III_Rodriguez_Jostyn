type TipoCompra = "skate" | "casual" | "deportivo";

class PedidoZapateria {
    constructor(
        public modelo: string,
        public tipo: TipoCompra,
        public cantidad: number,
        public precio: number
    ) {}

    subtotal(): number {
        return this.cantidad * this.precio;
    }

    descuento(): number {
        const subtotal = this.subtotal();
        return subtotal >= 500 ? subtotal * 0.15 : subtotal >= 200 ? subtotal * 0.10 : 0;
    }

    iva(): number {
        return (this.subtotal() - this.descuento()) * 0.15;
    }

    total(): number {
        return this.subtotal() - this.descuento() + this.iva();
    }
}

const pedidos = [
    new PedidoZapateria("DVS Comanche", "skate", 3, 85),
    new PedidoZapateria("Adidas Campus", "casual", 2, 90),
    new PedidoZapateria("DC Stag", "skate", 7, 80),
    new PedidoZapateria("New Balance 990", "deportivo", 2, 120),
    new PedidoZapateria("Puma Suede", "casual", 1, 75)
];

const facturas = pedidos.map(pedido => ({
    modelo: pedido.modelo,
    tipo: pedido.tipo,
    cantidad: pedido.cantidad,
    subtotal: pedido.subtotal(),
    descuento: pedido.descuento(),
    iva: pedido.iva(),
    total: pedido.total()
}));

console.table(facturas);
const total = facturas.reduce((suma, factura) => suma + factura.total, 0);
console.log("Total facturado:", total.toFixed(2));
console.log("Promedio:", (total / facturas.length).toFixed(2));
console.log("Mayor factura:", facturas.reduce((mayor, actual) => actual.total > mayor.total ? actual : mayor));
for (const tipo of ["skate", "casual", "deportivo"]) {
    console.log(tipo, facturas.filter(factura => factura.tipo === tipo).length);
}
console.table(facturas.filter(factura => factura.descuento > 0));
