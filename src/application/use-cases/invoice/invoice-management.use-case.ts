/**
 * Gestión de Facturas
 *
 * Solo maneja la generación automática de facturas para viajes completados.
 *
 */

import { Injectable, Inject } from '@nestjs/common';
import { Invoice, InvoiceStatus } from '../../../domain/entities';
import { Trip, TripStatus } from '../../../domain/entities';

export interface InvoiceRepository {
  findByTripId(tripId: string): Promise<Invoice[]>;
  create(invoiceData: {
    tripId: string;
    amount: number;
    tax: number;
    total: number;
    status: InvoiceStatus;
  }): Promise<Invoice>;
}

export interface TripRepository {
  findById(id: string): Promise<Trip | null>;
}

export interface InvoiceManagementUseCase {
  // Genera una factura automáticamente al completar un viaje
  generateInvoiceForTrip(tripId: string): Promise<Invoice>;
}

@Injectable()
export class InvoiceManagementUseCaseImpl implements InvoiceManagementUseCase {
  constructor(
    @Inject('InvoiceRepository')
    private readonly invoiceRepository: InvoiceRepository,
    @Inject('TripRepository')
    private readonly tripRepository: TripRepository,
  ) {}

  async generateInvoiceForTrip(tripId: string): Promise<Invoice> {
    if (!tripId) {
      throw new Error('ID de viaje es requerido');
    }

    // Verificar que el viaje existe y está completado
    const trip = await this.tripRepository.findById(tripId);
    if (!trip) {
      throw new Error('Viaje no encontrado');
    }

    if (trip.status !== TripStatus.COMPLETED) {
      throw new Error('Solo se pueden generar facturas para viajes completados');
    }

    // Verificar que no exista ya una factura para este viaje
    const existingInvoices = await this.invoiceRepository.findByTripId(tripId);
    if (existingInvoices.length > 0) {
      throw new Error('Ya existe una factura para este viaje');
    }

    // Calcular impuestos (19% IVA)
    const taxRate = 0.19;
    const amount = trip.fare;
    const tax = Math.round(amount * taxRate * 100) / 100;
    const total = Math.round((amount + tax) * 100) / 100;

    // Crear la factura
    return this.invoiceRepository.create({
      tripId,
      amount,
      tax,
      total,
      status: InvoiceStatus.PENDING,
    });
  }
}
