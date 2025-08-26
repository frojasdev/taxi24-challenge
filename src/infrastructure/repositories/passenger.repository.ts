/**
 * Repositorio de Pasajeros - Capa de Infraestructura
 *
 * Este repositorio implementa la interfaz PassengerRepository.
 *
 */

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Passenger } from '../../domain/entities';
import { PassengerRepository as IPassengerRepository } from '../../application/use-cases/passenger/find-passengers.use-case';

@Injectable()
export class PassengerRepository implements IPassengerRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Encuentra todos los pasajeros
   */
  async findAll(): Promise<Passenger[]> {
    const passengers = await this.prisma.passenger.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return passengers.map(this.mapToDomain);
  }

  /**
   * Encuentra un pasajero por ID
   */
  async findById(id: string): Promise<Passenger | null> {
    const passenger = await this.prisma.passenger.findUnique({
      where: { id },
    });

    return passenger ? this.mapToDomain(passenger) : null;
  }

  /**
   * Mapea el modelo de Prisma a la entidad del dominio
   */
  private mapToDomain(prismaPassenger: any): Passenger {
    return new Passenger(
      prismaPassenger.id,
      prismaPassenger.name,
      prismaPassenger.email,
      prismaPassenger.phone,
      prismaPassenger.createdAt,
      prismaPassenger.updatedAt,
    );
  }
}
