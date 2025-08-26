/**
 * Módulo de Viajes - Capa de Presentación
 *
 */

import { Module } from '@nestjs/common';
import { TripController } from '../controllers/trip.controller';
import { TripManagementUseCaseImpl } from '../../application/use-cases/trip/trip-management.use-case';
import { TripRepository } from '../../infrastructure/repositories/trip.repository';
import { DriverRepository } from '../../infrastructure/repositories/driver.repository';
import { PassengerRepository } from '../../infrastructure/repositories/passenger.repository';
import { PrismaService } from '../../infrastructure/database/prisma.service';

@Module({
  controllers: [TripController],
  providers: [
    // Caso de uso
    {
      provide: 'TripManagementUseCase',
      useClass: TripManagementUseCaseImpl,
    },
    // Repositorios
    {
      provide: 'TripRepository',
      useClass: TripRepository,
    },
    {
      provide: 'DriverRepository',
      useClass: DriverRepository,
    },
    {
      provide: 'PassengerRepository',
      useClass: PassengerRepository,
    },
    // Servicio de base de datos
    PrismaService,
  ],
  exports: ['TripRepository'],
})
export class TripModule {}
