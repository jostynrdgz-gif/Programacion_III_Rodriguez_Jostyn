const poteciaOfensiva: number = 80;
const resistenciaBlindaje: number = 60;
const proximidad: number = 70;

const nivelAmenaza: number = poteciaOfensiva + resistenciaBlindaje + proximidad;
let clasificacion : "Baja" | "Media" | "Alta" | "Critica";

if(nivelAmenaza){
    clasificacion= "Baja";
}else if (nivelAmenaza >= 100 && nivelAmenaza < 200){
    clasificacion="Media";
} else if (nivelAmenaza >=200 && nivelAmenaza < 300){
    clasificacion="Alta";
}else{
    clasificacion="Critica";
}

console.log(`nivel amenaza: ${nivelAmenaza}, clasificacion${clasificacion}`);
 

const energia: number = 700;
const consumoVuelo: number = 3000;
const reservaEnergia: number = 1000;

const estadoVuelo: string = energia - consumoVuelo >= reservaEnergia
    ? "vuelo seguro"
    : "Alerta de Energia";
console.log(`Estado del vuelo${estadoVuelo}`);

const produccionSensor: number | null = null;

const produccionEmergencia: number = 1500;

const produccionEstimada: number = produccionSensor ?? produccionEmergencia;
console.log(`Producion estimada ${produccionEstimada}`);
