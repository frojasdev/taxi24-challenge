/**
 * Controlador de Viajes
 *
 */

import {
  Controller,
  Get,
  Post,
  Put,
  Param,
  Body,
  Inject,
  NotFoundException,
  ValidationPipe,
  UsePipes,
} from '@nestjs/common';
import type { TripManagementUseCase } from '../../application/use-cases/trip/trip-management.use-case';
import { CreateTripDto } from '../../shared/dto/trip.dto';
import { UuidParamDto } from '../../shared/dto/validation.dto';

@Controller('trips')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class TripController {
  constructor(
    @Inject('TripManagementUseCase')
    private readonly tripManagementUseCase: TripManagementUseCase,
  ) {}

  /**
   * Obtiene todos los viajes activos
   * GET /trips/active
   */
  @Get('active')
  async getActiveTrips() {
    const trips = await this.tripManagementUseCase.findActive();
    return {
      data: trips,
      message: 'Viajes activos obtenidos exitosamente',
    };
  }

  /**
   * Crea una nueva solicitud de viaje
   * Asigna automáticamente un conductor disponible
   * POST /trips
   */
  @Post()
  async createTrip(@Body() createTripDto: CreateTripDto) {
    const trip = await this.tripManagementUseCase.createTripWithDriver(createTripDto);
    return {
      data: trip,
      message: 'Viaje creado y conductor asignado exitosamente',
    };
  }

  /**
   * Completa un viaje
   * PUT /trips/:id/complete
   */
  @Put(':id/complete')
  async completeTrip(@Param() params: UuidParamDto) {
    const trip = await this.tripManagementUseCase.completeTrip(params.id);
    return {
      data: trip,
      message: 'Viaje completado exitosamente',
    };
  }
}
