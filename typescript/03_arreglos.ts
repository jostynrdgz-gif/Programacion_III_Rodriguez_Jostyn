const numeros: number[] = [1, 2, 3, 4, 5];
console.log("Arreglo de números:", numeros);

const nombres: Array<string> = ["Juan", "María", "Pedro"];
console.log("Arreglo de nombres:", nombres);

const booleanos: boolean[] = [true, false, true];
console.log("Arreglo de booleanos:", booleanos);

// Accediendo a elementos del arreglo
console.log("Primer número:", numeros[0]);
console.log("Segundo nombre:", nombres[1]);
console.log("Tercer valor booleano:", booleanos[2]);

// Modificando elementos del arreglo
numeros[2] = 10;
console.log("Arreglo de números modificado:", numeros);

// Incluir un nuevo elemento al arreglo
nombres.push("Ana");
console.log("Arreglo de nombres modificado:", nombres);

// Eliminando el último elemento del arreglo
booleanos.pop();
console.log("Arreglo de booleanos modificado:", booleanos);

// Longitud del arreglo
console.log("Longitud del arreglo de números:", numeros.length);
console.log("Longitud del arreglo de nombres:", nombres.length);
console.log("Longitud del arreglo de booleanos:", booleanos.length);

type Producto = {
  id: number;
  nombre: string;
  precio: number;
  disponible: boolean;
};
const catalogo: Producto[] = [
  { id: 1, nombre: "Camiseta", precio: 19.99, disponible: true },
  { id: 2, nombre: "Pantalón", precio: 39.99, disponible: false },
  { id: 3, nombre: "Zapatos", precio: 59.99, disponible: true },
];

if (catalogo.length > 0) {
  console.log("primer producto del catalogo:", catalogo[0]);
  console.log("segundo producto del catalogo:", catalogo[1]);
  console.log("tercer producto del catalogo:", catalogo[2]);
} else {
    console.log("El catálogo de productos está vacío.");
}

console.log("Catálogo de productos:", catalogo);
const producto1: Producto = { id: 1, nombre: "Camiseta", precio: 19.99, disponible: true };
const producto2: Producto = { id: 2, nombre: "Pantalón", precio: 39.99, disponible: false };
const producto3: Producto = { id: 3, nombre: "Zapatos", precio: 59.99, disponible: true };

const productos: Producto[] = [producto1, producto2, producto3];        

// Accediendo a propiedades de los objetos en el arreglo
console.log("Nombre del primer producto:", producto1.nombre);
console.log("Precio del segundo producto:", producto2.precio);
console.log("Disponibilidad del tercer producto:", producto3.disponible);

//Filtrando productos disponibles
const productosDisponibles: Producto[] = catalogo.filter(producto => producto.disponible);
console.log("Productos disponibles:", productosDisponibles);

//mapeando nombres de productos
const nombresProductos: string[] = catalogo.map(producto => producto.nombre);
console.log("Nombres de productos:", nombresProductos);
