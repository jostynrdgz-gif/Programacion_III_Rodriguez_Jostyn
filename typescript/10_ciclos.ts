const lecturasRadar: number[] = [450.-1,788,0,1200,1500,2000,-50,650];

let objetivosValidos: number = 0;
let obetivosEnAlcance: number =0;
let lecturasInvalidas: number=0;

for(const distancia of lecturasRadar){
    if (distancia < 0 ){
        lecturasInvalidas++;
        console.log(`lectura Invalida ${distancia}`);
    } else if (distancia <= 1000){
        obetivosEnAlcance++;
        console.log(`objetivos en alcance: ${distancia}`);
    }else {
        objetivosValidos++;
        console.log(`objetivo valido${distancia}`);
    }
}

console.log(`Total de obejtivos validos: ${objetivosValidos}`);