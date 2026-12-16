import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { PracticaService } from './practica.service';

@Controller('practica')
export class PracticaController {
  constructor(private readonly service: PracticaService) {}
  @Get('saludo/:nombre') saludo(@Param('nombre') nombre: string) {
    return { saludo: `Bienvenido, ${nombre}` };
  }
  @Get('suma') suma(@Query('numero1') a: string, @Query('numero2') b: string) {
    return { resultado: this.service.calcular(a, b, 'suma') };
  }
  @Post('calculadora') calculadora(
    @Body() body: { numero1: number; numero2: number; operacion: string },
  ) {
    return {
      resultado: this.service.calcular(
        body.numero1,
        body.numero2,
        body.operacion,
      ),
    };
  }
  @Get('tabla/:numero/:hasta') tabla(
    @Param('numero', ParseIntPipe) n: number,
    @Param('hasta', ParseIntPipe) hasta: number,
  ) {
    return this.service.tabla(n, hasta);
  }
  @Post('promedio') promedio(@Body('numeros') numeros: number[]) {
    return { promedio: this.service.estadisticas(numeros).promedio };
  }
  @Get('triangulo/:base/:altura') triangulo(
    @Param('base') base: string,
    @Param('altura') altura: string,
  ) {
    return {
      area: (this.service.numero(base) * this.service.numero(altura)) / 2,
    };
  }
  @Post('promedio/estudiante') estudiante(
    @Body()
    body: {
      nombre: string;
      apellido: string;
      nota1: number;
      nota2: number;
      nota3: number;
    },
  ) {
    const promedio = this.service.estadisticas([
      body.nota1,
      body.nota2,
      body.nota3,
    ]).promedio;
    return {
      nombre: body.nombre,
      apellido: body.apellido,
      promedio,
      aprobado: promedio >= 8,
    };
  }
  @Post('estadisticas') estadisticas(@Body('numeros') numeros: number[]) {
    return this.service.estadisticas(numeros);
  }
  @Get('fizzbuzz/:hasta') fizzbuzz(
    @Param('hasta', ParseIntPipe) hasta: number,
  ) {
    return this.service.fizzbuzz(hasta);
  }
  @Post('palindromo') palindromo(@Body('texto') texto: string) {
    return this.service.palindromo(texto);
  }
  @Get('cabecera') cabecera(@Headers('user-agent') agente: string) {
    return { userAgent: agente ?? 'desconocido' };
  }
}
