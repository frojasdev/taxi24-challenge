/**
 * Controlador de Facturas
 *
 */

import {
  Controller,
  Post,
  Body,
  Inject,
  ValidationPipe,
  UsePipes,
} from '@nestjs/common';
import type { InvoiceManagementUseCase } from '../../application/use-cases/invoice/invoice-management.use-case';
import { GenerateInvoiceDto } from '../../shared/dto/invoice.dto';

@Controller('invoices')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class InvoiceController {
  constructor(
    @Inject('InvoiceManagementUseCase')
    private readonly invoiceManagementUseCase: InvoiceManagementUseCase,
  ) {}

  /**
   * Genera una factura para un viaje completado
   * POST /invoices/generate
   */
  @Post('generate')
  async generateInvoice(@Body() generateInvoiceDto: GenerateInvoiceDto) {
    const invoice = await this.invoiceManagementUseCase.generateInvoiceForTrip(
      generateInvoiceDto.tripId,
    );
    return {
      data: invoice,
      message: 'Factura generada exitosamente',
    };
  }
}
