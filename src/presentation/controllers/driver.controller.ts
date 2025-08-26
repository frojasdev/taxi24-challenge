/**
 * Controlador de Conductores
 *
 */

import {
  Controller,
  Get,
  Param,
  Query,
  Inject,
  NotFoundException,
  BadRequestException,
  ValidationPipe,
  UsePipes,
} from '@nestjs/common';
import type { FindDriversUseCase } from '../../application/use-cases/driver/find-drivers.use-case';
import {
  UuidParamDto,
  LocationQueryDto,
  CoordinateValidators,
} from '../../shared/dto/validation.dto';

@Controller('drivers')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class DriverController {
  constructor(
    @Inject('FindDriversUseCase')
    private readonly findDriversUseCase: FindDriversUseCase,
  ) {}

  /**
   * Obtiene todos los conductores
   * GET /drivers
   */
  @Get()
  async getAllDrivers() {
    const drivers = await this.findDriversUseCase.findAll();
    return {
      data: drivers,
      message: 'Conductores obtenidos exitosamente',
    };
  }

  /**
   * Obtiene todos los conductores disponibles (activos)
   * GET /drivers/available
   */
  @Get('available')
  async getAvailableDrivers() {
    const drivers = await this.findDriversUseCase.findAllAvailable();
    
    if (drivers.length === 0) {
      throw new NotFoundException('No hay conductores disponibles en este momento');
    }

    return {
      data: drivers,
      message: `${drivers.length} conductores disponibles obtenidos exitosamente`,
    };
  }

  /**
   * Obtiene conductores disponibles en un radio de 3km de una ubicación
   * GET /drivers/nearby?lat=...&lng=...&radius=...
   */
  @Get('nearby')
  async getDriversInRadius(@Query() locationQuery: LocationQueryDto) {
    const lat = parseFloat(locationQuery.lat);
    const lng = parseFloat(locationQuery.lng);
    const radiusKm = parseFloat(locationQuery.radius || '3');

    // Validar coordenadas
    if (!CoordinateValidators.validateLatitude(lat)) {
      throw new BadRequestException(
        'La latitud debe estar entre -90 y 90 grados',
      );
    }

    if (!CoordinateValidators.validateLongitude(lng)) {
      throw new BadRequestException(
        'La longitud debe estar entre -180 y 180 grados',
      );
    }

    if (!CoordinateValidators.validateRadius(radiusKm)) {
      throw new BadRequestException(
        'El radio debe ser mayor a 0 y menor a 1000 km',
      );
    }

    const drivers = await this.findDriversUseCase.findAvailableInRadius(
      lat,
      lng,
      radiusKm,
    );

    if (drivers.length === 0) {
      throw new NotFoundException(
        `No se encontraron conductores disponibles en un radio de ${radiusKm}km`
      );
    }

    return {
      data: drivers,
      message: `${drivers.length} conductores disponibles encontrados en radio de ${radiusKm}km`,
    };
  }

  /**
   * Obtiene un conductor específico por ID
   * GET /drivers/:id
   */
  @Get(':id')
  async getDriverById(@Param() params: UuidParamDto) {
    const driver = await this.findDriversUseCase.findById(params.id);

    if (!driver) {
      throw new NotFoundException(
        `No se encontró el conductor con ID: ${params.id}`,
      );
    }

    return {
      data: driver,
      message: 'Conductor obtenido exitosamente',
    };
  }
}
