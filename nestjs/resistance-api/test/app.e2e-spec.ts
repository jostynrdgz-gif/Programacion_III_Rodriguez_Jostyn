import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Resistance API', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ transform: true, whitelist: true }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('responde a las prácticas y valida los vehículos', async () => {
    await request(app.getHttpServer()).get('/').expect(200);
    await request(app.getHttpServer())
      .get('/practica/suma?numero1=2&numero2=6')
      .expect(200, { resultado: 8 });
    await request(app.getHttpServer())
      .post('/vehiculos')
      .send({ placa: 'INVALIDA' })
      .expect(400);
    const response = await request(app.getHttpServer())
      .post('/vehiculos')
      .send({
        placa: 'PBA-1234',
        marca: 'Toyota',
        modelo: 'Corolla',
        anio: 2020,
        color: 'Gris',
        precio: 15000,
      })
      .expect(201);
    await request(app.getHttpServer())
      .get('/vehiculos/placa/PBA-1234')
      .expect(200);
    await request(app.getHttpServer())
      .delete(`/vehiculos/${response.body.id}`)
      .expect(204);
  });
});
