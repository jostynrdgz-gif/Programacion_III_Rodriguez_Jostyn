import { PracticaService } from './practica.service';
describe('PracticaService', () => {
  const service = new PracticaService();
  it('calcula promedios y operaciones, incluido cero', () => {
    expect(service.calcular(3, 3, 'resta')).toBe(0);
    expect(service.estadisticas([2, 4, 8]).promedio).toBeCloseTo(14 / 3);
    expect(() => service.calcular(3, 0, 'division')).toThrow();
    expect(service.palindromo('Anita lava la tina').esPalindromo).toBe(true);
  });
});
