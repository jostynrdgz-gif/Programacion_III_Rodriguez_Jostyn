const ventasTienda: number = 80;
const ventasWeb: number = 60;
const ventasRedes: number = 70;
const totalVentas: number = ventasTienda + ventasWeb + ventasRedes;
let demanda: "Baja" | "Media" | "Alta" | "Muy alta";
if (totalVentas < 100) {
    demanda = "Baja";
} else if (totalVentas < 200) {
    demanda = "Media";
} else if (totalVentas < 300) {
    demanda = "Alta";
} else {
    demanda = "Muy alta";
}
console.log(`Pares vendidos: ${totalVentas}, demanda: ${demanda}`);
const stock: number = 70;
const pedido: number = 30;
const reserva: number = 10;
const estado: string = stock - pedido >= reserva ? "Pedido autorizado" : "Stock insuficiente para mantener la reserva";
console.log(estado);
const ventasRegistradas: number | null = null;
const ventasPromedio: number = 1500;
const ventasEstimadas: number = ventasRegistradas ?? ventasPromedio;
console.log(`Ventas estimadas: $${ventasEstimadas}`);
