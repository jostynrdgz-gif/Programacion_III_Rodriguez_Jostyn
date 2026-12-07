type Cliente = {
    nombre: string;
    correo: string;
    activo: boolean;
};
const cliente: Cliente = { nombre: "Jostyn", correo: "jostyn@example.com", activo: true };
interface Zapato {
    id: number;
    nombre: string;
    talla: number;
    precio: number;
    stock: number;
}
const zapato1: Zapato = { id: 1, nombre: "DVS Comanche", talla: 40, precio: 85, stock: 5 };
const zapato2: Zapato = { id: 2, nombre: "DC Stag", talla: 41, precio: 80, stock: 0 };
const zapatos: Array<Zapato> = [zapato1, zapato2];
console.log(`Cliente FOUNDSHOEZ: ${cliente.nombre}, correo: ${cliente.correo}`);
zapatos.forEach(zapato => {
    console.log(`${zapato.nombre}, talla ${zapato.talla}, $${zapato.precio}, stock: ${zapato.stock}`);
});
const cantidad: number = 2;
if (cliente.activo && cantidad > 0 && Number.isInteger(cantidad) && zapato1.stock >= cantidad) {
    zapato1.stock -= cantidad;
    console.log(`Venta registrada: $${(zapato1.precio * cantidad).toFixed(2)}`);
    console.log(`Stock restante: ${zapato1.stock}`);
} else {
    console.log("No se puede registrar la venta");
}
