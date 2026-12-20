class EntregaPedido {
    constructor(public modelo: string) {}

    calcularCosto(): number {
        return 0;
    }
}

class EnvioLocal extends EntregaPedido {
    override calcularCosto(): number {
        return 3;
    }
}

class EnvioNacional extends EntregaPedido {
    constructor(modelo: string, private peso: number) {
        super(modelo);
    }

    override calcularCosto(): number {
        return 5 + this.peso * 0.8;
    }
}

const pedidos: EntregaPedido[] = [
    new EntregaPedido("Adidas Campus"),
    new EnvioLocal("DC Stag"),
    new EnvioNacional("DVS Comanche", 2)
];

for (const pedido of pedidos) {
    console.log(`${pedido.modelo}: envío $${pedido.calcularCosto().toFixed(2)}`);
}
