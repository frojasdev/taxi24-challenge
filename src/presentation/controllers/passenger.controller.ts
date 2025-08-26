/**
 * Controlador de Pasajeros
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
import type { FindPassengersUseCase } from '../../application/use-cases/passenger/find-passengers.use-case';
import {
  UuidParamDto,
  LocationWithLimitQueryDto,
  CoordinateValidators,
} from '../../shared/dto/validation.dto';

@Controller('passengers')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class PassengerController {
  constructor(
    @Inject('FindPassengersUseCase')
    private readonly findPassengersUseCase: FindPassengersUseCase,
  ) {}

  /**
   * Obtiene todos los pasajeros
   * GET /passengers
   */
  @Get()
  async getAllPassengers() {
    const passengers = await this.findPassengersUseCase.findAll();
    return {
      data: passengers,
      message: 'Pasajeros obtenidos exitosamente',
    };
  }

  /**
   * Obtiene un pasajero específico por ID
   * GET /passengers/:id
   */
  @Get(':id')
  async getPassengerById(@Param() params: UuidParamDto) {
    const passenger = await this.findPassengersUseCase.findById(params.id);

    if (!passenger) {
      throw new NotFoundException(
        `No se encontró el pasajero con ID: ${params.id}`,
      );
    }

    return {
      data: passenger,
      message: 'Pasajero obtenido exitosamente',
    };
  }

  /**
   * Obtiene los 3 conductores más cercanos al punto de partida de un pasajero
   * GET /passengers/:id/nearest-drivers?lat={lat}&lng={lng}&limit=3
   */
  @Get(':id/nearest-drivers')
  async getNearestDrivers(
    @Param() params: UuidParamDto,
    @Query() query: LocationWithLimitQueryDto,
  ) {
    const lat = parseFloat(query.lat);
    const lng = parseFloat(query.lng);
    const limitNumber = parseInt(query.limit || '3', 10);

    // Validar coordenadas
    if (!CoordinateValidators.validateLatitude(lat)) {
      throw new BadRequestException('La latitud debe estar entre -90 y 90 grados');
    }

    if (!CoordinateValidators.validateLongitude(lng)) {
      throw new BadRequestException('La longitud debe estar entre -180 y 180 grados');
    }

    // Validar límite
    if (!CoordinateValidators.validateLimit(limitNumber)) {
      throw new BadRequestException('El límite debe estar entre 1 y 100 conductores');
    }

    const drivers = await this.findPassengersUseCase.findNearestDrivers(
      params.id,
      lat,
      lng,
      limitNumber,
    );

    if (drivers.length === 0) {
      throw new NotFoundException(
        'No se encontraron conductores disponibles cerca de la ubicación especificada'
      );
    }

    return {
      data: drivers,
      message: `${drivers.length} conductores más cercanos encontrados para el pasajero`,
    };
  }
}
