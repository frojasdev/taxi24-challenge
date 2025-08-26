/**
 * Repositorio de Viajes
 *
 * Maneja operaciones básicas de viajes: crear, buscar activos, buscar por ID y actualizar estado.
 *
 */

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Trip, TripStatus } from '../../domain/entities';
import { TripRepository as ITripRepository } from '../../application/use-cases/trip/trip-management.use-case';

@Injectable()
export class TripRepository implements ITripRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Encuentra un viaje por ID
   */
  async findById(id: string): Promise<Trip | null> {
    const trip = await this.prisma.trip.findUnique({
      where: { id },
    });

    return trip ? this.mapToDomain(trip) : null;
  }

  /**
   * Encuentra viajes activos (PENDING, ASSIGNED, IN_PROGRESS)
   */
  async findActive(): Promise<Trip[]> {
    const trips = await this.prisma.trip.findMany({
      where: {
        status: {
          in: ['PENDING', 'ASSIGNED', 'IN_PROGRESS'],
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return trips.map(this.mapToDomain);
  }

  /**
   * Crea un nuevo viaje
   */
  async create(tripData: {
    status: TripStatus;
    pickupLat: number;
    pickupLng: number;
    dropoffLat: number;
    dropoffLng: number;
    distance: number;
    fare: number;
    passengerId: string;
    driverId?: string;
  }): Promise<Trip> {
    const trip = await this.prisma.trip.create({
      data: tripData,
    });

    return this.mapToDomain(trip);
  }

  /**
   * Actualiza el estado de un viaje
   */
  async updateStatus(id: string, status: TripStatus): Promise<Trip | null> {
    const trip = await this.prisma.trip.update({
      where: { id },
      data: { 
        status,
        ...(status === TripStatus.COMPLETED && { completedAt: new Date() })
      },
    });

    return this.mapToDomain(trip);
  }

  /**
   * Mapea el modelo de Prisma a la entidad del dominio
   */
  private mapToDomain(prismaTrip: any): Trip {
    return new Trip(
      prismaTrip.id,
      prismaTrip.status as TripStatus,
      prismaTrip.pickupLat,
      prismaTrip.pickupLng,
      prismaTrip.dropoffLat,
      prismaTrip.dropoffLng,
      prismaTrip.distance,
      prismaTrip.fare,
      prismaTrip.driverId,
      prismaTrip.passengerId,
      prismaTrip.startedAt,
      prismaTrip.completedAt,
      prismaTrip.createdAt,
      prismaTrip.updatedAt,
    );
  }
}
