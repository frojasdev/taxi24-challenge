/**
 * Entidad Invoice (Factura) - Capa de Dominio
 *
 * Esta entidad contiene las reglas de negocio puras para una factura.
 *
 */

export enum InvoiceStatus {
  PENDING = 'PENDING', // Factura pendiente de pago
  PAID = 'PAID', // Factura pagada
  CANCELLED = 'CANCELLED', // Factura cancelada
}

export class Invoice {
  constructor(
    public readonly id: string,
    public readonly tripId: string,
    public readonly amount: number,
    public readonly tax: number,
    public readonly total: number,
    public readonly status: InvoiceStatus,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  /**
   * Regla de negocio: Una factura debe tener un monto válido
   */
  public hasValidAmount(): boolean {
    return this.amount > 0 && this.amount < 10000; // Máximo $10,000
  }

  /**
   * Regla de negocio: Una factura debe tener un impuesto válido
   */
  public hasValidTax(): boolean {
    return this.tax >= 0 && this.tax <= this.amount * 0.5; // Máximo 50% del monto
  }

  /**
   * Regla de negocio: Una factura debe tener un total válido
   */
  public hasValidTotal(): boolean {
    const expectedTotal = this.amount + this.tax;
    return Math.abs(this.total - expectedTotal) < 0.01; // Tolerancia de 1 centavo
  }

  /**
   * Regla de negocio: Una factura puede ser pagada
   */
  public canBePaid(): boolean {
    return this.status === InvoiceStatus.PENDING;
  }

  /**
   * Regla de negocio: Una factura puede ser cancelada
   */
  public canBeCancelled(): boolean {
    return this.status === InvoiceStatus.PENDING;
  }

  /**
   * Método para marcar la factura como pagada
   */
  public markAsPaid(): Invoice {
    if (!this.canBePaid()) {
      throw new Error('No se puede marcar esta factura como pagada');
    }

    return new Invoice(
      this.id,
      this.tripId,
      this.amount,
      this.tax,
      this.total,
      InvoiceStatus.PAID,
      this.createdAt,
      new Date(),
    );
  }

  /**
   * Método para cancelar la factura
   */
  public cancel(): Invoice {
    if (!this.canBeCancelled()) {
      throw new Error('No se puede cancelar esta factura');
    }

    return new Invoice(
      this.id,
      this.tripId,
      this.amount,
      this.tax,
      this.total,
      InvoiceStatus.CANCELLED,
      this.createdAt,
      new Date(),
    );
  }

  /**
   * Factory method para crear una Invoice
   */
  static create(
    tripId: string,
    amount: number,
    taxRate: number = 0.16, // 16% por defecto
  ): Invoice {
    const now = new Date();
    const id = crypto.randomUUID();

    const tax = Math.round(amount * taxRate * 100) / 100;
    const total = Math.round((amount + tax) * 100) / 100;

    return new Invoice(
      id,
      tripId,
      amount,
      tax,
      total,
      InvoiceStatus.PENDING,
      now,
      now,
    );
  }
}
