class InventarioZapateria {
    private pares: number;

    constructor(private capacidad: number, initial: number) {
        if (!Number.isInteger(capacidad) || !Number.isInteger(initial) || initial < 0 || initial > capacidad) {
            throw new Error("Inventario inicial inválido");
        }
        this.pares = initial;
    }

    consultarStock(): number {
        return this.pares;
    }

    recibir(cantidad: number): void {
        if (!Number.isInteger(cantidad) || cantidad < 1 || this.pares + cantidad > this.capacidad) {
            throw new Error("La entrada supera la capacidad o es inválida");
        }
        this.pares += cantidad;
    }

    vender(cantidad: number): void {
        if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > this.pares) {
            throw new Error("No hay suficientes pares disponibles");
        }
        this.pares -= cantidad;
    }
}

const bodega = new InventarioZapateria(50, 20);
bodega.recibir(10);
bodega.vender(4);
console.log("Stock FOUNDSHOEZ:", bodega.consultarStock());
