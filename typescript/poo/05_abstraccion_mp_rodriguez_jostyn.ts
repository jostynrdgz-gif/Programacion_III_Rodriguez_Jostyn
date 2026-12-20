abstract class MetodoPago {
    constructor(public nombre: string) {}

    abstract calcularComision(monto: number): number;

    cobrar(monto: number): void {
        console.log(`${this.nombre}: $${(monto + this.calcularComision(monto)).toFixed(2)}`);
    }
}

class PagoEfectivo extends MetodoPago {
    override calcularComision(_monto: number): number {
        return 0;
    }
}

class PagoTarjeta extends MetodoPago {
    override calcularComision(monto: number): number {
        return monto * 0.03;
    }
}

const pagos: MetodoPago[] = [new PagoEfectivo("Efectivo"), new PagoTarjeta("Tarjeta")];
pagos.forEach(pago => pago.cobrar(85));
