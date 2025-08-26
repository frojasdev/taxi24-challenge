/**
 * Módulo de Pasajeros - Capa de Presentación
 *
 */

import { Module } from '@nestjs/common';
import { PassengerController } from '../controllers/passenger.controller';
import { FindPassengersUseCaseImpl } from '../../application/use-cases/passenger/find-passengers.use-case';
import { PassengerRepository } from '../../infrastructure/repositories/passenger.repository';
import { DriverRepository } from '../../infrastructure/repositories/driver.repository';
import { PrismaService } from '../../infrastructure/database/prisma.service';

@Module({
  controllers: [PassengerController],
  providers: [
    // Caso de uso
    {
      provide: 'FindPassengersUseCase',
      useClass: FindPassengersUseCaseImpl,
    },
    // Repositorios
    {
      provide: 'PassengerRepository',
      useClass: PassengerRepository,
    },
    {
      provide: 'DriverRepository',
      useClass: DriverRepository,
    },
    // Servicio de base de datos
    PrismaService,
  ],
  exports: ['PassengerRepository', 'DriverRepository'],
})
export class PassengerModule {}
