// src/proximity/proximity.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { ProximityService } from './proximity.service';
import { ProximityController } from './proximity.controller';
import { Magasin } from '../magasins/entities/magasin.entity';
import { TrackingModule } from '../tracking/tracking.module';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Magasin]),
    ScheduleModule.forRoot(), 
    TrackingModule,           
    NotificationsModule,      
  ],
  controllers: [ProximityController],
  providers: [ProximityService],
  exports: [ProximityService], 
})
export class ProximityModule {}