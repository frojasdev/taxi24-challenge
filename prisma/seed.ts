/**
 * Script de Seed - Datos de Prueba
 *
 * Este script inserta datos de prueba en la base de datos para poder probar las APIs.
 * Se ejecuta con: npx prisma db seed
 *
 * Datos localizados en Talca, Chile.
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Limpiar datos existentes
  await prisma.invoice.deleteMany();
  await prisma.trip.deleteMany();
  await prisma.driver.deleteMany();
  await prisma.passenger.deleteMany();

  console.log('🧹 Datos existentes eliminados');

  const drivers = await Promise.all([
    prisma.driver.create({
      data: {
        name: 'Juan Carlos González',
        email: 'juan.gonzalez@taxi24.cl',
        phone: '+56912345678',
        license: 'ABC123456',
        isActive: true,
        latitude: -35.4264,
        longitude: -71.6554,
      },
    }),
    prisma.driver.create({
      data: {
        name: 'María Elena Silva',
        email: 'maria.silva@taxi24.cl',
        phone: '+56923456789',
        license: 'DEF789012',
        isActive: true,
        latitude: -35.4300,
        longitude: -71.6500,
      },
    }),
    prisma.driver.create({
      data: {
        name: 'Carlos Alberto Morales',
        email: 'carlos.morales@taxi24.cl',
        phone: '+56934567890',
        license: 'GHI345678',
        isActive: true,
        latitude: -35.4200,
        longitude: -71.6600,
      },
    }),
    prisma.driver.create({
      data: {
        name: 'Ana Patricia Herrera',
        email: 'ana.herrera@taxi24.cl',
        phone: '+56945678901',
        license: 'JKL901234',
        isActive: true,
        latitude: -35.4350,
        longitude: -71.6450,
      },
    }),
    prisma.driver.create({
      data: {
        name: 'Roberto Andrés Fuentes',
        email: 'roberto.fuentes@taxi24.cl',
        phone: '+56956789012',
        license: 'MNO567890',
        isActive: true,
        latitude: -35.4150,
        longitude: -71.6650,
      },
    }),
    prisma.driver.create({
      data: {
        name: 'Patricia Carmen Rojas',
        email: 'patricia.rojas@taxi24.cl',
        phone: '+56967890123',
        license: 'PQR123456',
        isActive: false,
        latitude: -35.4400,
        longitude: -71.6400,
      },
    }),
  ]);

  console.log(`🚗 ${drivers.length} conductores creados`);

  const passengers = await Promise.all([
    prisma.passenger.create({
      data: {
        name: 'Pedro Alejandro Martínez',
        email: 'pedro.martinez@email.cl',
        phone: '+56978901234',
      },
    }),
    prisma.passenger.create({
      data: {
        name: 'Laura Fernanda Torres',
        email: 'laura.torres@email.cl',
        phone: '+56989012345',
      },
    }),
    prisma.passenger.create({
      data: {
        name: 'Miguel Ángel Contreras',
        email: 'miguel.contreras@email.cl',
        phone: '+56990123456',
      },
    }),
    prisma.passenger.create({
      data: {
        name: 'Carmen Gloria Espinoza',
        email: 'carmen.espinoza@email.cl',
        phone: '+56901234567',
      },
    }),
  ]);

  console.log(`👤 ${passengers.length} pasajeros creados`);

  const trips = await Promise.all([
    prisma.trip.create({
      data: {
        status: 'PENDING',
        pickupLat: -35.4264,
        pickupLng: -71.6554,
        dropoffLat: -35.4300,
        dropoffLng: -71.6500,
        distance: 0.8,
        fare: 6.60,
        passengerId: passengers[0].id,
      },
    }),
    prisma.trip.create({
      data: {
        status: 'ASSIGNED',
        pickupLat: -35.4200,
        pickupLng: -71.6600,
        dropoffLat: -35.4350,
        dropoffLng: -71.6450,
        distance: 2.1,
        fare: 9.20,
        driverId: drivers[0].id,
        passengerId: passengers[1].id,
      },
    }),
    prisma.trip.create({
      data: {
        status: 'IN_PROGRESS',
        pickupLat: -35.4150,
        pickupLng: -71.6650,
        dropoffLat: -35.4264,
        dropoffLng: -71.6554,
        distance: 1.5,
        fare: 8.00,
        driverId: drivers[1].id,
        passengerId: passengers[2].id,
      },
    }),
    prisma.trip.create({
      data: {
        status: 'COMPLETED',
        pickupLat: -35.4264,
        pickupLng: -71.6554,
        dropoffLat: -35.4200,
        dropoffLng: -71.6600,
        distance: 1.2,
        fare: 7.40,
        driverId: drivers[2].id,
        passengerId: passengers[3].id,
        completedAt: new Date(),
      },
    }),
  ]);

  console.log(`🚕 ${trips.length} viajes creados`);

  const invoices = await Promise.all([
    prisma.invoice.create({
      data: {
        tripId: trips[3].id,
        amount: 7.40,
        tax: 1.41,
        total: 8.81,
        status: 'PENDING',
      },
    }),
  ]);

  console.log(`🧾 ${invoices.length} factura creada`);

  console.log('✅ Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('❌ Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
