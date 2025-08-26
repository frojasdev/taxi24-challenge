/**
 * Repositorio de Conductores - Capa de Infraestructura
 *
 * Este repositorio implementa la interfaz DriverRepository.
 *
 */

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Driver } from '../../domain/entities';
import { DriverRepository as IDriverRepository } from '../../application/use-cases/driver/find-drivers.use-case';

@Injectable()
export class DriverRepository implements IDriverRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Encuentra todos los conductores
   */
  async findAll(): Promise<Driver[]> {
    const drivers = await this.prisma.driver.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return drivers.map(this.mapToDomain);
  }

  /**
   * Encuentra un conductor por ID
   */
  async findById(id: string): Promise<Driver | null> {
    const driver = await this.prisma.driver.findUnique({
      where: { id },
    });

    return driver ? this.mapToDomain(driver) : null;
  }

  /**
   * Encuentra conductores disponibles (activos)
   */
  async findAvailable(): Promise<Driver[]> {
    const drivers = await this.prisma.driver.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    });

    return drivers.map(this.mapToDomain);
  }

  /**
   * Encuentra conductores disponibles en un radio específico
   */
  async findAvailableInRadius(
    lat: number,
    lng: number,
    radiusKm: number,
  ): Promise<Driver[]> {
    // Por simplicidad, obtenemos todos los conductores disponibles
    // En una implementación real, usarías una consulta geoespacial
    const drivers = await this.prisma.driver.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    });

    return drivers.map(this.mapToDomain).filter(driver => {
      const distance = this.calculateDistance(lat, lng, driver.latitude, driver.longitude);
      return distance <= radiusKm;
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
    return R * c;
  }

  /**
   * Mapea el modelo de Prisma a la entidad del dominio
   */
  private mapToDomain(prismaDriver: any): Driver {
    return new Driver(
      prismaDriver.id,
      prismaDriver.name,
      prismaDriver.email,
      prismaDriver.phone,
      prismaDriver.license,
      prismaDriver.isActive,
      prismaDriver.latitude,
      prismaDriver.longitude,
      prismaDriver.createdAt,
      prismaDriver.updatedAt,
    );
  }
}
