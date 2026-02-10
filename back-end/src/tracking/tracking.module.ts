import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrackingController } from './tracking.controller';
import { TrackingService } from './tracking.service';
import { UserLocation } from './entities/user-location.entity';
import { User } from '../user/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserLocation, User]),
  ],
  controllers: [TrackingController],
  providers: [TrackingService],
  exports: [TrackingService], 
})
export class TrackingModule {}