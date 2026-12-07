class Zapato {
    nombre: string;
    stock: number;
    constructor(nombre: string, stock: number) {
        this.nombre = nombre;
        this.stock = stock;
    }
    vender(cantidad: number, reserva: number): void {
        if (!Number.isInteger(cantidad) || cantidad <= 0 || !Number.isInteger(reserva) || reserva < 0) {
            throw new Error("La cantidad debe ser positiva y la reserva no puede ser negativa");
        }
        if (this.stock - cantidad < reserva) {
            throw new Error("No hay suficientes pares para mantener la reserva");
        }
        this.stock -= cantidad;
        console.log(`${this.nombre}: ${cantidad} pares vendidos, stock restante: ${this.stock}`);
    }
}
const campus = new Zapato("Adidas Campus", 10);
const comanche = new Zapato("DVS Comanche", 8);
const stag = new Zapato("DC Stag", 6);
console.log("Modelo:", campus.nombre, "Stock:", campus.stock);
console.log("Otros modelos:", comanche.nombre, stag.nombre);
campus.vender(3, 2);
