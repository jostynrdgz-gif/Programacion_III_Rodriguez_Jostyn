import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  Min,
} from 'class-validator';

export class CreateVehiculoDto {
  @Matches(/^[A-Z]{3}-?\d{3,4}$/) placa!: string;
  @IsString() @Length(2, 40) marca!: string;
  @IsString() @Length(1, 40) modelo!: string;
  @IsInt() @Min(1900) @Max(2100) anio!: number;
  @IsString() @Length(3, 20) color!: string;
  @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) precio!: number;
  @IsOptional() @IsBoolean() disponible?: boolean;
}
