import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { FiltroVehiculosDto } from './dto/filtro-vehiculos.dto';
import { VehiculosService } from './vehiculos.service';

@Controller('vehiculos')
export class VehiculosController {
  constructor(private readonly service: VehiculosService) {}
  @Post() create(@Body() dto: CreateVehiculoDto) {
    return this.service.create(dto);
  }
  @Get() findAll(@Query() filtro: FiltroVehiculosDto) {
    return this.service.findAll(filtro);
  }
  @Get('resumen') resumen() {
    return this.service.resumen();
  }
  @Get('placa/:placa') findByPlaca(@Param('placa') placa: string) {
    return this.service.findByPlaca(placa);
  }
  @Get(':id') findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }
  @Patch(':id') update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateVehiculoDto,
  ) {
    return this.service.update(id, dto);
  }
  @Put(':id') replace(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateVehiculoDto,
  ) {
    return this.service.replace(id, dto);
  }
  @Delete(':id') @HttpCode(204) remove(@Param('id', ParseUUIDPipe) id: string) {
    this.service.remove(id);
  }
}
