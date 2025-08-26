/**
 * DTOs de Validación
 * 
 * DTOs reutilizables para validar parámetros comunes de la API.
 *
 */

import {
  IsUUID,
  IsNumberString,
  IsOptional,
  IsString,
  IsNotEmpty,
} from 'class-validator';

/**
 * DTO para validar parámetros de ID
 */
export class UuidParamDto {
  @IsString({ message: 'El ID debe ser una cadena válida' })
  @IsNotEmpty({ message: 'El ID no puede estar vacío' })
  id: string;
}

/**
 * DTO para validar coordenadas geográficas
 */
export class LocationQueryDto {
  @IsNumberString({}, { message: 'La latitud debe ser un número válido' })
  lat: string;

  @IsNumberString({}, { message: 'La longitud debe ser un número válido' })
  lng: string;

  @IsOptional()
  @IsNumberString({}, { message: 'El radio debe ser un número válido' })
  radius?: string = '3';
}

/**
 * DTO para validar límites de paginación
 */
export class LimitQueryDto {
  @IsOptional()
  @IsNumberString({}, { message: 'El límite debe ser un número válido' })
  limit?: string = '3';
}

/**
 * DTO para validar ubicación y límite juntos
 */
export class LocationWithLimitQueryDto {
  @IsNumberString({}, { message: 'La latitud debe ser un número válido' })
  lat: string;

  @IsNumberString({}, { message: 'La longitud debe ser un número válido' })
  lng: string;

  @IsOptional()
  @IsNumberString({}, { message: 'El límite debe ser un número válido' })
  limit?: string = '3';
}



/**
 * Helpers para validar rangos numéricos después de la transformación
 */
export class CoordinateValidators {
  static validateLatitude(lat: number): boolean {
    return lat >= -90 && lat <= 90;
  }

  static validateLongitude(lng: number): boolean {
    return lng >= -180 && lng <= 180;
  }

  static validateRadius(radius: number): boolean {
    return radius > 0 && radius <= 1000; // máximo 1000km
  }

  static validateLimit(limit: number): boolean {
    return limit > 0 && limit <= 100; // máximo 100 elementos
  }
}
