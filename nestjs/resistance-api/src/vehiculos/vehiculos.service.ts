import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { FiltroVehiculosDto } from './dto/filtro-vehiculos.dto';
import { Vehiculo } from './vehiculo.interface';

@Injectable()
export class VehiculosService {
  private readonly inventario = new Map<string, Vehiculo>();

  create(dto: CreateVehiculoDto) {
    const placa = this.normalizar(dto.placa);
    this.validarPlaca(placa);
    const vehiculo: Vehiculo = {
      ...dto,
      placa,
      id: randomUUID(),
      disponible: dto.disponible ?? true,
      creadoEn: new Date().toISOString(),
    };
    this.inventario.set(vehiculo.id, vehiculo);
    return vehiculo;
  }

  findAll(filtro: FiltroVehiculosDto = {}) {
    if (
      filtro.anioMin !== undefined &&
      filtro.anioMax !== undefined &&
      filtro.anioMin > filtro.anioMax
    ) {
      throw new BadRequestException('El año mínimo supera el máximo');
    }
    const buscar = filtro.buscar?.toLowerCase();
    const resultado = [...this.inventario.values()].filter(
      (v) =>
        (!filtro.marca ||
          v.marca.toLowerCase() === filtro.marca.toLowerCase()) &&
        (filtro.anioMin === undefined || v.anio >= filtro.anioMin) &&
        (filtro.anioMax === undefined || v.anio <= filtro.anioMax) &&
        (filtro.disponible === undefined ||
          v.disponible === filtro.disponible) &&
        (!buscar ||
          `${v.placa} ${v.modelo} ${v.marca}`.toLowerCase().includes(buscar)),
    );
    const campo = filtro.ordenarPor;
    if (campo)
      resultado.sort((a, b) => {
        const x = a[campo],
          y = b[campo];
        const comparacion =
          typeof x === 'number' && typeof y === 'number'
            ? x - y
            : String(x).localeCompare(String(y));
        return filtro.orden === 'DESC' ? -comparacion : comparacion;
      });
    return resultado;
  }

  findOne(id: string) {
    const vehiculo = this.inventario.get(id);
    if (!vehiculo) throw new NotFoundException('Vehículo no encontrado');
    return vehiculo;
  }

  findByPlaca(placa: string) {
    const vehiculo = [...this.inventario.values()].find(
      (v) => v.placa === this.normalizar(placa),
    );
    if (!vehiculo) throw new NotFoundException('Placa no encontrada');
    return vehiculo;
  }

  update(id: string, dto: UpdateVehiculoDto) {
    const vehiculo = this.findOne(id);
    const placa = dto.placa ? this.normalizar(dto.placa) : vehiculo.placa;
    this.validarPlaca(placa, id);
    const actualizado = { ...vehiculo, ...dto, placa };
    this.inventario.set(id, actualizado);
    return actualizado;
  }

  replace(id: string, dto: CreateVehiculoDto) {
    const actual = this.findOne(id);
    const placa = this.normalizar(dto.placa);
    this.validarPlaca(placa, id);
    const actualizado = {
      ...dto,
      placa,
      id,
      creadoEn: actual.creadoEn,
      disponible: dto.disponible ?? true,
    };
    this.inventario.set(id, actualizado);
    return actualizado;
  }

  remove(id: string) {
    this.findOne(id);
    this.inventario.delete(id);
  }

  resumen() {
    const vehiculos = [...this.inventario.values()];
    const disponibles = vehiculos.filter((v) => v.disponible);
    return {
      total: vehiculos.length,
      disponibles: disponibles.length,
      noDisponibles: vehiculos.length - disponibles.length,
      valorInventario: vehiculos.reduce((suma, v) => suma + v.precio, 0),
    };
  }

  private normalizar(placa: string) {
    return placa.toUpperCase().replace(/-/g, '');
  }
  private validarPlaca(placa: string, id?: string) {
    if (
      [...this.inventario.values()].some(
        (v) => v.placa === placa && v.id !== id,
      )
    )
      throw new ConflictException('La placa ya está registrada');
  }
}
