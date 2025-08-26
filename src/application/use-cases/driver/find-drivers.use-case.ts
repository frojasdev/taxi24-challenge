/**
 * Caso de Uso: Find Drivers (Encontrar Conductores)
 *
 * Esta clase implementa la lógica de aplicación para encontrar conductores.
 *
 */

import { Injectable, Inject } from '@nestjs/common';
import { Driver } from '../../../domain/entities';

// Interface del repositorio (se implementará en infraestructura)
export interface DriverRepository {
  findAll(): Promise<Driver[]>;
  findById(id: string): Promise<Driver | null>;
  findAvailable(): Promise<Driver[]>;
}

export interface FindDriversUseCase {
  /**
   * Encuentra todos los conductores
   */
  findAll(): Promise<Driver[]>;

  /**
   * Encuentra todos los conductores disponibles (activos)
   */
  findAllAvailable(): Promise<Driver[]>;

  /**
   * Encuentra un conductor por ID
   */
  findById(id: string): Promise<Driver | null>;

  /**
   * Encuentra conductores disponibles en un radio específico
   */
  findAvailableInRadius(
    latitude: number,
    longitude: number,
    radiusKm: number,
  ): Promise<Driver[]>;
}

@Injectable()
export class FindDriversUseCaseImpl implements FindDriversUseCase {
  constructor(
    @Inject('DriverRepository')
    private readonly driverRepository: DriverRepository,
  ) {}

  async findAll(): Promise<Driver[]> {
    // Lógica de aplicación: obtener todos los conductores
    return this.driverRepository.findAll();
  }

  async findAllAvailable(): Promise<Driver[]> {
    // Lógica de aplicación: obtener solo conductores activos/disponibles
    const allDrivers = await this.driverRepository.findAll();
    return allDrivers.filter((driver) => driver.canReceiveTrips());
  }

  async findById(id: string): Promise<Driver | null> {
    // Lógica de aplicación: validar ID y buscar conductor
    if (!id || id.trim() === '') {
      throw new Error('ID de conductor es requerido');
    }

    return this.driverRepository.findById(id);
  }

  async findAvailableInRadius(
    latitude: number,
    longitude: number,
    radiusKm: number,
  ): Promise<Driver[]> {
    // Lógica de aplicación: validar parámetros y buscar conductores
    if (radiusKm <= 0 || radiusKm > 100) {
      throw new Error('Radio debe estar entre 0 y 100 km');
    }

    if (!this.isValidCoordinate(latitude, longitude)) {
      throw new Error('Coordenadas inválidas');
    }

    // Obtener conductores disponibles
    const availableDrivers = await this.driverRepository.findAvailable();

    // Filtrar por radio usando las reglas de negocio del dominio
    return availableDrivers.filter((driver) => {
      if (!driver.canReceiveTrips()) {
        return false;
      }

      const distance = driver.calculateDistanceTo(latitude, longitude);
      return distance <= radiusKm;
    });
  }

  private isValidCoordinate(lat: number, lng: number): boolean {
    return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
  }
}
