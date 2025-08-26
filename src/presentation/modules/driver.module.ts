/**
 * Módulo de Conductores - Capa de Presentación
 *
 */

import { Module } from '@nestjs/common';
import { DriverController } from '../controllers/driver.controller';
import { FindDriversUseCaseImpl } from '../../application/use-cases/driver/find-drivers.use-case';
import { DriverRepository } from '../../infrastructure/repositories/driver.repository';
import { PrismaService } from '../../infrastructure/database/prisma.service';

@Module({
  controllers: [DriverController],
  providers: [
    // Caso de uso
    {
      provide: 'FindDriversUseCase',
      useClass: FindDriversUseCaseImpl,
    },
    // Repositorio
    {
      provide: 'DriverRepository',
      useClass: DriverRepository,
    },
    // Servicio de base de datos
    PrismaService,
  ],
  exports: [PrismaService], // Exportamos PrismaService para que otros módulos puedan usarlo
})
export class DriverModule {}
