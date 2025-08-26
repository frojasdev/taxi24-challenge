/**
 * DTOs para Viajes - Capa Compartida
 *
 */

import {
  IsNumber,
  IsString,
  IsOptional,
  Min,
  Max,
  IsUUID,
  IsEnum,
  IsNotEmpty,
} from 'class-validator';

export enum TripStatus {
  PENDING = 'PENDING',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export class CreateTripDto {
  @IsNumber({}, { message: 'La latitud de recogida debe ser un número válido' })
  @Min(-90, { message: 'La latitud de recogida debe ser mayor o igual a -90' })
  @Max(90, { message: 'La latitud de recogida debe ser menor o igual a 90' })
  pickupLat: number;

  @IsNumber({}, { message: 'La longitud de recogida debe ser un número válido' })
  @Min(-180, { message: 'La longitud de recogida debe ser mayor o igual a -180' })
  @Max(180, { message: 'La longitud de recogida debe ser menor o igual a 180' })
  pickupLng: number;

  @IsNumber({}, { message: 'La latitud de destino debe ser un número válido' })
  @Min(-90, { message: 'La latitud de destino debe ser mayor o igual a -90' })
  @Max(90, { message: 'La latitud de destino debe ser menor o igual a 90' })
  dropoffLat: number;

  @IsNumber({}, { message: 'La longitud de destino debe ser un número válido' })
  @Min(-180, { message: 'La longitud de destino debe ser mayor o igual a -180' })
  @Max(180, { message: 'La longitud de destino debe ser menor o igual a 180' })
  dropoffLng: number;

  @IsString({ message: 'El ID del pasajero debe ser una cadena válida' })
  @IsNotEmpty({ message: 'El ID del pasajero es obligatorio' })
  passengerId: string;
}


