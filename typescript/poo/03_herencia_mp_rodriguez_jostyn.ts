class Calzado {
    constructor(public modelo: string, protected precio: number) {}

    mostrarPrecio(): void {
        console.log(`${this.modelo}: $${this.precio.toFixed(2)}`);
    }
}

class ZapatoSkate extends Calzado {
    constructor(modelo: string, precio: number, public suela: string) {
        super(modelo, precio);
    }

    describirSuela(): void {
        console.log(`${this.modelo} tiene suela de ${this.suela}`);
    }
}

class ZapatoCasual extends Calzado {
    aplicarDescuento(porcentaje: number): number {
        return this.precio * (1 - porcentaje / 100);
    }
}

const comanche = new ZapatoSkate("DVS Comanche", 85, "goma");
const campus = new ZapatoCasual("Adidas Campus", 90);
comanche.mostrarPrecio();
comanche.describirSuela();
console.log("Campus con descuento:", campus.aplicarDescuento(10));
