import { VehiculosService } from './vehiculos.service';
describe('VehiculosService', () => {
  const dto = {
    placa: 'PBA-1234',
    marca: 'Toyota',
    modelo: 'Corolla',
    anio: 2020,
    color: 'Gris',
    precio: 15000,
  };
  it('crea, filtra, actualiza y elimina vehículos', () => {
    const service = new VehiculosService();
    const vehiculo = service.create(dto);
    expect(service.findByPlaca(dto.placa).id).toBe(vehiculo.id);
    expect(() => service.create(dto)).toThrow();
    service.update(vehiculo.id, { disponible: false });
    expect(service.findAll({ disponible: true })).toHaveLength(0);
    expect(service.resumen().noDisponibles).toBe(1);
    service.remove(vehiculo.id);
    expect(service.findAll()).toHaveLength(0);
  });
});
