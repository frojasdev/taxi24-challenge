/**
 * Módulo de Facturas - Capa de Presentación
 *
 */

import { Module } from '@nestjs/common';
import { InvoiceController } from '../controllers/invoice.controller';
import { InvoiceManagementUseCaseImpl } from '../../application/use-cases/invoice/invoice-management.use-case';
import { InvoiceRepository } from '../../infrastructure/repositories/invoice.repository';
import { TripRepository } from '../../infrastructure/repositories/trip.repository';
import { PrismaService } from '../../infrastructure/database/prisma.service';

@Module({
  controllers: [InvoiceController],
  providers: [
    // Caso de uso
    {
      provide: 'InvoiceManagementUseCase',
      useClass: InvoiceManagementUseCaseImpl,
    },
    // Repositorios
    {
      provide: 'InvoiceRepository',
      useClass: InvoiceRepository,
    },
    {
      provide: 'TripRepository',
      useClass: TripRepository,
    },
    // Servicio de base de datos
    PrismaService,
  ],
  exports: ['InvoiceRepository'],
})
export class InvoiceModule {}
