/**
 * Caso de Uso: Find Passengers (Encontrar Pasajeros)
 *
 * Esta clase implementa la lógica de aplicación para encontrar pasajeros.
 *
 */

import { Injectable, Inject } from '@nestjs/common';
import { Passenger } from '../../../domain/entities';
import { Driver } from '../../../domain/entities';

export interface PassengerRepository {
  findAll(): Promise<Passenger[]>;
  findById(id: string): Promise<Passenger | null>;
}

export interface DriverRepository {
  findAvailableInRadius(lat: number, lng: number, radiusKm: number): Promise<Driver[]>;
}

export interface FindPassengersUseCase {
  /**
   * Encuentra todos los pasajeros
   */
  findAll(): Promise<Passenger[]>;

  /**
   * Encuentra un pasajero por ID
   */
  findById(id: string): Promise<Passenger | null>;

  /**
   * Encuentra los conductores más cercanos a una ubicación específica
   */
  findNearestDrivers(passengerId: string, lat: number, lng: number, limit: number): Promise<Driver[]>;
}

@Injectable()
export class FindPassengersUseCaseImpl implements FindPassengersUseCase {
  constructor(
    @Inject('PassengerRepository')
    private readonly passengerRepository: PassengerRepository,
    @Inject('DriverRepository')
    private readonly driverRepository: DriverRepository,
  ) {}

  async findAll(): Promise<Passenger[]> {
    // Lógica de aplicación: obtener todos los pasajeros
    return this.passengerRepository.findAll();
  }

  async findById(id: string): Promise<Passenger | null> {
    // Lógica de aplicación: validar ID y buscar pasajero
    if (!id || id.trim() === '') {
      throw new Error('ID de pasajero es requerido');
    }

    return this.passengerRepository.findById(id);
  }

  async findNearestDrivers(
    passengerId: string,
    lat: number,
    lng: number,
    limit: number = 3,
  ): Promise<Driver[]> {
    // Validar parámetros
    if (!passengerId) {
      throw new Error('ID de pasajero es requerido');
    }

    if (limit <= 0 || limit > 100) {
      throw new Error('El límite debe estar entre 1 y 100 conductores');
    }

    // Verificar que el pasajero existe
    const passenger = await this.passengerRepository.findById(passengerId);
    if (!passenger) {
      throw new Error('Pasajero no encontrado');
    }

    // Buscar conductores disponibles en un radio de 10km de la ubicación del pasajero
    const nearbyDrivers = await this.driverRepository.findAvailableInRadius(
      lat,
      lng,
      10, // Radio de búsqueda de 10km
    );

    // Retornar solo el número limitado de conductores más cercanos
    return nearbyDrivers.slice(0, limit);
  }
}
