/**
 * DTOs para Facturas - Capa Compartida
 *
 * Estos DTOs validan y transforman los datos de entrada para las facturas.
 *
 */

import {
  IsString,
  IsOptional,
  IsUUID,
  IsEnum,
  IsNotEmpty,
} from 'class-validator';

export enum InvoiceStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED',
}

export class GenerateInvoiceDto {
  @IsString({ message: 'El ID del viaje debe ser una cadena válida' })
  @IsNotEmpty({ message: 'El ID del viaje es obligatorio' })
  tripId: string;
}
