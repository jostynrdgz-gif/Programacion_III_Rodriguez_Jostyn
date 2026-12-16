import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class FiltroVehiculosDto {
  @IsOptional() @IsString() marca?: string;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1900) anioMin?: number;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1900) anioMax?: number;
  @IsOptional()
  @Transform(({ value }) =>
    value === 'true' ? true : value === 'false' ? false : value,
  )
  @IsBoolean()
  disponible?: boolean;
  @IsOptional() @IsString() buscar?: string;
  @IsOptional() @IsIn(['placa', 'marca', 'anio', 'precio']) ordenarPor?:
    'placa' | 'marca' | 'anio' | 'precio';
  @IsOptional() @IsIn(['ASC', 'DESC']) orden?: 'ASC' | 'DESC';
}
