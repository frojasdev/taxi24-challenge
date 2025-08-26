/**
 * Entidad Passenger (Pasajero) - Capa de Dominio
 *
 * Esta entidad contiene las reglas de negocio puras para un pasajero.
 *
 */

export class Passenger {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly phone: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  /**
   * Regla de negocio: Un pasajero debe tener un email válido
   */
  public hasValidEmail(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  /**
   * Regla de negocio: Un pasajero debe tener un teléfono válido
   */
  public hasValidPhone(): boolean {
    const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
    return phoneRegex.test(this.phone) && this.phone.length >= 10;
  }

  /**
   * Regla de negocio: Un pasajero debe tener datos válidos para solicitar viajes
   */
  public canRequestTrips(): boolean {
    return this.hasValidEmail() && this.hasValidPhone();
  }

  /**
   * Factory method para crear un Passenger
   */
  static create(name: string, email: string, phone: string): Passenger {
    const now = new Date();
    const id = crypto.randomUUID();

    return new Passenger(id, name, email, phone, now, now);
  }
}
