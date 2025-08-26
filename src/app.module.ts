import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DriverModule } from './presentation/modules/driver.module';
import { PassengerModule } from './presentation/modules/passenger.module';
import { TripModule } from './presentation/modules/trip.module';
import { InvoiceModule } from './presentation/modules/invoice.module';

@Module({
  imports: [DriverModule, PassengerModule, TripModule, InvoiceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
