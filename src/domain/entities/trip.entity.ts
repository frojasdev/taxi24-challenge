/**
 * Entidad Trip (Viaje) - Capa de Dominio
 *
 * Esta entidad contiene las reglas de negocio puras para un viaje.
 *
 */

export enum TripStatus {
  PENDING = 'PENDING', // Pendiente de asignar conductor
  ASSIGNED = 'ASSIGNED', // Conductor asignado
  IN_PROGRESS = 'IN_PROGRESS', // Viaje en curso
  COMPLETED = 'COMPLETED', // Viaje completado
  CANCELLED = 'CANCELLED', // Viaje cancelado
}

export class Trip {
  constructor(
    public readonly id: string,
    public readonly status: TripStatus,
    public readonly pickupLat: number,
    public readonly pickupLng: number,
    public readonly dropoffLat: number,
    public readonly dropoffLng: number,
    public readonly distance: number,
    public readonly fare: number,
    public readonly driverId: string | null,
    public readonly passengerId: string,
    public readonly startedAt: Date | null,
    public readonly completedAt: Date | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  /**
   * Regla de negocio: Un viaje debe tener coordenadas válidas
   */
  public hasValidCoordinates(): boolean {
    return (
      this.pickupLat >= -90 &&
      this.pickupLat <= 90 &&
      this.pickupLng >= -180 &&
      this.pickupLng <= 180 &&
      this.dropoffLat >= -90 &&
      this.dropoffLat <= 90 &&
      this.dropoffLng >= -180 &&
      this.dropoffLng <= 180
    );
  }

  /**
   * Regla de negocio: Un viaje debe tener una distancia válida
   */
  public hasValidDistance(): boolean {
    return this.distance > 0 && this.distance < 1000; // Máximo 1000km
  }

  /**
   * Regla de negocio: Un viaje debe tener un precio válido
   */
  public hasValidFare(): boolean {
    return this.fare > 0 && this.fare < 10000; // Máximo $10,000
  }

  /**
   * Regla de negocio: Un viaje puede ser asignado a un conductor
   */
  public canAssignDriver(): boolean {
    return this.status === TripStatus.PENDING;
  }

  /**
   * Regla de negocio: Un viaje puede ser iniciado
   */
  public canStart(): boolean {
    return this.status === TripStatus.ASSIGNED && this.driverId !== null;
  }

  /**
   * Regla de negocio: Un viaje puede ser completado
   */
  public canComplete(): boolean {
    return this.status === TripStatus.IN_PROGRESS;
  }

  /**
   * Regla de negocio: Un viaje puede ser cancelado
   */
  public canCancel(): boolean {
    return (
      this.status === TripStatus.PENDING || this.status === TripStatus.ASSIGNED
    );
  }

  /**
   * Método para asignar un conductor al viaje
   */
  public assignDriver(driverId: string): Trip {
    if (!this.canAssignDriver()) {
      throw new Error('No se puede asignar conductor a este viaje');
    }

    return new Trip(
      this.id,
      TripStatus.ASSIGNED,
      this.pickupLat,
      this.pickupLng,
      this.dropoffLat,
      this.dropoffLng,
      this.distance,
      this.fare,
      driverId,
      this.passengerId,
      null,
      null,
      this.createdAt,
      new Date(),
    );
  }

  /**
   * Método para iniciar el viaje
   */
  public start(): Trip {
    if (!this.canStart()) {
      throw new Error('No se puede iniciar este viaje');
    }

    return new Trip(
      this.id,
      TripStatus.IN_PROGRESS,
      this.pickupLat,
      this.pickupLng,
      this.dropoffLat,
      this.dropoffLng,
      this.distance,
      this.fare,
      this.driverId,
      this.passengerId,
      new Date(),
      null,
      this.createdAt,
      new Date(),
    );
  }

  /**
   * Método para completar el viaje
   */
  public complete(): Trip {
    if (!this.canComplete()) {
      throw new Error('No se puede completar este viaje');
    }

    return new Trip(
      this.id,
      TripStatus.COMPLETED,
      this.pickupLat,
      this.pickupLng,
      this.dropoffLat,
      this.dropoffLng,
      this.distance,
      this.fare,
      this.driverId,
      this.passengerId,
      this.startedAt,
      new Date(),
      this.createdAt,
      new Date(),
    );
  }

  /**
   * Factory method para crear un Trip
   */
  static create(
    pickupLat: number,
    pickupLng: number,
    dropoffLat: number,
    dropoffLng: number,
    passengerId: string,
  ): Trip {
    const now = new Date();
    const id = crypto.randomUUID();

    // Calcular distancia aproximada (fórmula simple)
    const distance = this.calculateDistance(
      pickupLat,
      pickupLng,
      dropoffLat,
      dropoffLng,
    );

    // Calcular tarifa base (ejemplo: $2 por km + $5 base)
    const fare = Math.round((distance * 2 + 5) * 100) / 100;

    return new Trip(
      id,
      TripStatus.PENDING,
      pickupLat,
      pickupLng,
      dropoffLat,
      dropoffLng,
      distance,
      fare,
      null, // driverId
      passengerId,
      null, // startedAt
      null, // completedAt
      now,
      now,
    );
  }

  private static calculateDistance(
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number,
  ): number {
    const R = 6371; // Radio de la Tierra en kilómetros
    const dLat = this.toRadians(lat2 - lat1);
    const dLng = this.toRadians(lng2 - lng1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) *
        Math.cos(this.toRadians(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c * 100) / 100; // Redondear a 2 decimales
  }

  private static toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }
}
