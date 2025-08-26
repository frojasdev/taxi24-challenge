/**
 * Entidad Driver (Conductor) - Capa de Dominio
 *
 * Esta entidad contiene las reglas de negocio puras para un conductor.
 *
 */

export class Driver {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly phone: string,
    public readonly license: string,
    public readonly isActive: boolean,
    public readonly latitude: number,
    public readonly longitude: number,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  /**
   * Regla de negocio: Un conductor debe tener coordenadas válidas
   */
  public hasValidCoordinates(): boolean {
    return (
      this.latitude >= -90 &&
      this.latitude <= 90 &&
      this.longitude >= -180 &&
      this.longitude <= 180
    );
  }

  /**
   * Regla de negocio: Un conductor debe estar activo para recibir viajes
   */
  public canReceiveTrips(): boolean {
    return this.isActive && this.hasValidCoordinates();
  }

  /**
   * Regla de negocio: Calcular distancia a otro punto (fórmula de Haversine)
   */
  public calculateDistanceTo(lat: number, lng: number): number {
    const R = 6371; // Radio de la Tierra en kilómetros
    const dLat = this.toRadians(lat - this.latitude);
    const dLng = this.toRadians(lng - this.longitude);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(this.latitude)) *
        Math.cos(this.toRadians(lat)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  /**
   * Factory method para crear un Driver
   */
  static create(
    name: string,
    email: string,
    phone: string,
    license: string,
    latitude: number,
    longitude: number,
  ): Driver {
    const now = new Date();
    const id = crypto.randomUUID();

    return new Driver(
      id,
      name,
      email,
      phone,
      license,
      true, // isActive por defecto
      latitude,
      longitude,
      now,
      now,
    );
  }
}
