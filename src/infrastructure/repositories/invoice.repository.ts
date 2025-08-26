/**
 * Repositorio de Facturas
 *
 * Maneja la creación de facturas y búsqueda por viaje.
 *
 */

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Invoice, InvoiceStatus } from '../../domain/entities';
import { InvoiceRepository as IInvoiceRepository } from '../../application/use-cases/invoice/invoice-management.use-case';

@Injectable()
export class InvoiceRepository implements IInvoiceRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Encuentra facturas por ID de viaje
   */
  async findByTripId(tripId: string): Promise<Invoice[]> {
    const invoices = await this.prisma.invoice.findMany({
      where: { tripId },
      orderBy: { createdAt: 'desc' },
    });

    return invoices.map(this.mapToDomain);
  }

  /**
   * Crea una nueva factura
   */
  async create(invoiceData: {
    tripId: string;
    amount: number;
    tax: number;
    total: number;
    status: InvoiceStatus;
  }): Promise<Invoice> {
    const invoice = await this.prisma.invoice.create({
      data: invoiceData,
    });

    return this.mapToDomain(invoice);
  }

  /**
   * Mapea el modelo de Prisma a la entidad del dominio
   */
  private mapToDomain(prismaInvoice: any): Invoice {
    return new Invoice(
      prismaInvoice.id,
      prismaInvoice.tripId,
      prismaInvoice.amount,
      prismaInvoice.tax,
      prismaInvoice.total,
      prismaInvoice.status as InvoiceStatus,
      prismaInvoice.createdAt,
      prismaInvoice.updatedAt,
    );
  }
}
