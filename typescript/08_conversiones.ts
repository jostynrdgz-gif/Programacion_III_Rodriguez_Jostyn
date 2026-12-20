const recargaRecibida = "8500";
const recargaEnergia: number = 1500;

//CONVERSION DE STRING A NUMERO SANDO PARSEINT
const energiaTotal = parseInt(recargaRecibida) + recargaEnergia;
console.log("Energia total: " + energiaTotal);

//OTRA FORMA DE CONVERTIR STRING A NUMERO USANDO EL OPERADOR UNARIO +
const energiaTotal2 = +recargaRecibida + recargaEnergia;
console.log("Energia total 2: " + energiaTotal2);

//CONNVERSION DE STRING A NUMERO USANDO  Number()
const energiaTotal3 = Number(recargaRecibida) + recargaEnergia;
console.log("Energia total 3: " + energiaTotal3);

//CONVERSION DE NUMERO A STRING
const energiaTotalString = energiaTotal.toString();
console.log("Energia total como string: " + energiaTotalString);


const energiaTotalString2 = "255,7";
const energiaTotalFloat = parseFloat(energiaTotalString2)+ recargaEnergia;
console.log("Energia total como float: " + energiaTotalFloat);
