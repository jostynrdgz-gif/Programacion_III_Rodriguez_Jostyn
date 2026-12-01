console.log("Enumeraciones en TypeScript");
enum Color {
  Rojo = "Rojo",
  Verde = "Verde",
  Azul = "Azul"
}

const colorFavorito: Color = Color.Verde;
console.log(`color favorito es: ${colorFavorito}`);

enum Estado {
    activo = 1,
    Inactivo,
    Pendiente
}

const estadoActual: Estado = Estado.activo;
console.log(`estado actual es: ${estadoActual}`);


console.log("unidades en typeScript");
type ID = number | string;

const id1: ID = 123;
console.log(`ID 1: ${id1}`);

const id2: ID = "abc123";
console.log(`ID 2: ${id2}`);

type ResultadoOperacion = "Exitoso" | "Error";

const resultado1: ResultadoOperacion = "Exitoso";
console.log(`Resultado 1: ${resultado1}`);

console.log("uniones literal type en TypeScript");
type Direccion = "Norte" | "Sur" | "Este" | "Oeste";

const direccion1: Direccion = "Norte";
console.log(`Direccion 1: ${direccion1}`);

const direccion2: Direccion = "Este";
console.log(`Direccion 2: ${direccion2}`);
type Dado = 1 | 2 | 3 | 4 | 5 | 6;
const dato: Dado = 4;
console.log(`valor del dado: ${dato}`);

