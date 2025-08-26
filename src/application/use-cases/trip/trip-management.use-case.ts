/**
 * Gestión de Viajes
 *
 * Maneja la lógica de negocio para crear, asignar conductores y completar viajes.
 *
 */

import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { Trip, TripStatus, Driver } from '../../../domain/entities';

export interface TripRepository {
  findById(id: string): Promise<Trip | null>;
  findActive(): Promise<Trip[]>;
  create(tripData: {
    status: TripStatus;
    pickupLat: number;
    pickupLng: number;
    dropoffLat: number;
    dropoffLng: number;
    distance: number;
    fare: number;
    passengerId: string;
    driverId?: string;
  }): Promise<Trip>;
  updateStatus(id: string, status: TripStatus): Promise<Trip | null>;
}

export interface DriverRepository {
  findAvailableInRadius(lat: number, lng: number, radiusKm: number): Promise<Driver[]>;
}

export interface PassengerRepository {
  findById(id: string): Promise<any | null>;
}

export interface TripManagementUseCase {
  // Obtener viajes activos
  findActive(): Promise<Trip[]>;
  
  // Crear viaje con conductor asignado automáticamente
  createTripWithDriver(tripData: {
    pickupLat: number;
    pickupLng: number;
    dropoffLat: number;
    dropoffLng: number;
    passengerId: string;
  }): Promise<Trip>;
  
  // Completar un viaje
  completeTrip(tripId: string): Promise<Trip>;
}

@Injectable()
export class TripManagementUseCaseImpl implements TripManagementUseCase {
  constructor(
    @Inject('TripRepository')
    private readonly tripRepository: TripRepository,
    @Inject('DriverRepository')
    private readonly driverRepository: DriverRepository,
    @Inject('PassengerRepository')
    private readonly passengerRepository: PassengerRepository,
  ) {}

  async findActive(): Promise<Trip[]> {
    return this.tripRepository.findActive();
  }

  async createTripWithDriver(tripData: {
    pickupLat: number;
    pickupLng: number;
    dropoffLat: number;
    dropoffLng: number;
    passengerId: string;
  }): Promise<Trip> {
    // Validar datos básicos
    if (!tripData.passengerId) {
      throw new Error('ID de pasajero es requerido');
    }

    // Verificar que el pasajero existe
    const passenger = await this.passengerRepository.findById(tripData.passengerId);
    if (!passenger) {
      throw new Error('Pasajero no encontrado');
    }

    // Calcular distancia usando fórmula de Haversine
    const distance = this.calculateDistance(
      tripData.pickupLat,
      tripData.pickupLng,
      tripData.dropoffLat,
      tripData.dropoffLng,
    );

    // Validar que la distancia sea razonable
    if (distance < 0.1) {
      throw new Error('La distancia mínima debe ser de 0.1 km');
    }
    if (distance > 500) {
      throw new Error('La distancia máxima permitida es de 500 km');
    }

    // Calcular tarifa: $5 base + $2 por km
    const fare = this.calculateFare(distance);

    // Buscar conductor disponible en radio de 3km
    const availableDrivers = await this.driverRepository.findAvailableInRadius(
      tripData.pickupLat,
      tripData.pickupLng,
      3,
    );

    if (availableDrivers.length === 0) {
      throw new Error('No hay conductores disponibles en el área');
    }

    // Crear el viaje con conductor asignado
    return this.tripRepository.create({
      ...tripData,
      distance,
      fare,
      status: TripStatus.ASSIGNED,
      driverId: availableDrivers[0].id,
    });
  }

  /**
   * Calcula la distancia entre dos puntos usando la fórmula de Haversine
   */
  private calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371; // Radio de la Tierra en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c * 100) / 100; // Redondear a 2 decimales
  }

  /**
   * Calcula la tarifa basada en la distancia
   */
  private calculateFare(distance: number): number {
    const baseFare = 5.0; // Tarifa base de $5
    const ratePerKm = 2.0; // $2 por kilómetro
    const fare = baseFare + (distance * ratePerKm);
    return Math.round(fare * 100) / 100; // Redondear a 2 decimales
  }

  async completeTrip(tripId: string): Promise<Trip> {
    if (!tripId) {
      throw new Error('ID de viaje es requerido');
    }

    // Verificar que el viaje existe
    const trip = await this.tripRepository.findById(tripId);
    if (!trip) {
      throw new Error('Viaje no encontrado');
    }

    if (trip.status === TripStatus.COMPLETED) {
      throw new Error('El viaje ya está completado');
    }

    // Completar el viaje
    const updatedTrip = await this.tripRepository.updateStatus(
      tripId,
      TripStatus.COMPLETED,
    );
    
    if (!updatedTrip) {
      throw new Error('Error al completar el viaje');
    }

    return updatedTrip;
  }
}

