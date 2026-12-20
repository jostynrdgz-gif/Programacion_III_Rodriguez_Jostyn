import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PracticaModule } from './practica/practica.module';

import { VehiculosModule } from './vehiculos/vehiculos.module';

@Module({
  imports: [PracticaModule, VehiculosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
