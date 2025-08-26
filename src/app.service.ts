import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getApiInfo() {
    return {
      message: '🚕 API Taxi24 - Sistema de Gestión de Taxis',
      version: '0.0.1',
      description: 'API REST para gestión de conductores, pasajeros, viajes y facturas',
      endpoints: {
        drivers: {
          'GET /drivers': 'Obtener todos los conductores',
          'GET /drivers/available': 'Obtener conductores disponibles',
          'GET /drivers/nearby': 'Conductores en radio específico',
          'GET /drivers/:id': 'Obtener conductor por ID',
        },
        passengers: {
          'GET /passengers': 'Obtener todos los pasajeros',
          'GET /passengers/:id': 'Obtener pasajero por ID',
          'GET /passengers/:id/nearest-drivers': 'Conductores más cercanos',
        },
        trips: {
          'POST /trips': 'Crear viaje (asigna conductor automáticamente)',
          'GET /trips/active': 'Obtener viajes activos',
          'PUT /trips/:id/complete': 'Completar viaje',
        },
        invoices: {
          'POST /invoices/generate': 'Generar factura para viaje completado',
        },
      },
    };
  }
}
