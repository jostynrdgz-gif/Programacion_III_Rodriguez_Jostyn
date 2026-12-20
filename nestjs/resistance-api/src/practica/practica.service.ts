import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {
  numero(valor: unknown): number {
    if (
      typeof valor !== 'number' &&
      (typeof valor !== 'string' || !valor.trim())
    )
      throw new BadRequestException('Número inválido');
    const numero = Number(valor);
    if (!Number.isFinite(numero))
      throw new BadRequestException('Número inválido');
    return numero;
  }

  calcular(primero: unknown, segundo: unknown, operacion: string) {
    const a = this.numero(primero),
      b = this.numero(segundo);
    switch (operacion) {
      case 'suma':
        return a + b;
      case 'resta':
        return a - b;
      case 'multiplicacion':
        return a * b;
      case 'division':
        if (b === 0) throw new BadRequestException('No se divide entre cero');
        return a / b;
      default:
        throw new BadRequestException('Operación no reconocida');
    }
  }

  tabla(numero: number, hasta: number) {
    this.limite(hasta);
    return Array.from({ length: hasta }, (_, i) => ({
      expresion: `${numero} x ${i + 1}`,
      resultado: numero * (i + 1),
    }));
  }

  estadisticas(entrada: unknown) {
    if (!Array.isArray(entrada) || !entrada.length)
      throw new BadRequestException('Se requiere una lista de números');
    const numeros = entrada.map((n) => this.numero(n)).sort((a, b) => a - b);
    const suma = numeros.reduce((total, n) => total + n, 0);
    const medio = Math.floor(numeros.length / 2);
    const mediana =
      numeros.length % 2
        ? numeros[medio]
        : (numeros[medio - 1] + numeros[medio]) / 2;
    return {
      cantidad: numeros.length,
      suma,
      promedio: suma / numeros.length,
      minimo: numeros[0],
      maximo: numeros[numeros.length - 1],
      mediana,
    };
  }

  fizzbuzz(hasta: number) {
    this.limite(hasta);
    return Array.from({ length: hasta }, (_, i) => {
      const n = i + 1;
      return (
        (n % 3 === 0 ? 'Fizz' : '') + (n % 5 === 0 ? 'Buzz' : '') || String(n)
      );
    });
  }

  palindromo(texto: unknown) {
    if (typeof texto !== 'string')
      throw new BadRequestException('Se requiere texto');
    const limpio = texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[^a-z0-9]/g, '');
    return {
      original: texto,
      normalizado: limpio,
      esPalindromo: limpio === [...limpio].reverse().join(''),
    };
  }

  private limite(hasta: number) {
    if (!Number.isInteger(hasta) || hasta < 1 || hasta > 1000)
      throw new BadRequestException('El límite debe estar entre 1 y 1000');
  }
}
