import { Injectable } from '@nestjs/common';
@Injectable()
export class AppService {
  estado() {
    return { mensaje: 'Resistance API funcionando' };
  }
}
