import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserLocation } from './entities/user-location.entity';
import { UpdateLocationDto } from './dto/update-location.dto';
import { User } from '../user/entities/user.entity';

@Injectable()
export class TrackingService {
  private readonly logger = new Logger(TrackingService.name);

  constructor(
    @InjectRepository(UserLocation)
    private readonly locationRepository: Repository<UserLocation>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

 
  async updateLocation(
    userId: number,
    locationDto: UpdateLocationDto,
  ): Promise<UserLocation> {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new Error('Utilisateur non trouvé');
    }

    
    await this.locationRepository.delete({ userId: userId });

    
    const location = this.locationRepository.create({
      userId: userId,
      user: user,
      location: {
        type: 'Point',
        coordinates: [locationDto.longitude, locationDto.latitude],
      },
      accuracy: locationDto.accuracy,
      speed: locationDto.speed,
      altitude: locationDto.altitude,
    });

    const saved = await this.locationRepository.save(location);

    this.logger.log(
      ` Position mise à jour pour user ${userId}: [${locationDto.longitude.toFixed(6)}, ${locationDto.latitude.toFixed(6)}]`,
    );

    return saved;
  }

  
  async getLastLocation(userId: number): Promise<UserLocation | null> {
    return this.locationRepository.findOne({
      where: { userId: userId },
    });
  }

 
  async getActiveUsers(minutesAgo: number = 10): Promise<UserLocation[]> {
    const timeThreshold = new Date(Date.now() - minutesAgo * 60 * 1000);

    return this.locationRepository
      .createQueryBuilder('location')
      .innerJoinAndSelect('location.user', 'user')
      .where('location.createdAt > :threshold', { threshold: timeThreshold })
      .andWhere('user.role = :role', { role: 'client' })
      .getMany();
  }

 
  async findUsersNearPoint(
    longitude: number,
    latitude: number,
    radiusMeters: number = 100,
    minutesAgo: number = 10,
  ): Promise<UserLocation[]> {
    const timeThreshold = new Date(Date.now() - minutesAgo * 60 * 1000);

    return this.locationRepository
      .createQueryBuilder('location')
      .innerJoinAndSelect('location.user', 'user')
      .where('location.createdAt > :threshold', { threshold: timeThreshold })
      .andWhere(
        `ST_DWithin(
          location.location::geography,
          ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography,
          :radius
        )`,
        { lng: longitude, lat: latitude, radius: radiusMeters },
      )
      .getMany();
  }

  
  async deleteUserLocation(userId: number): Promise<void> {
    await this.locationRepository.delete({ userId: userId });
    this.logger.log(`Position supprimée pour user ${userId}`);
  }

  
  async cleanInactiveUsers(daysInactive: number = 7): Promise<number> {
    const threshold = new Date(Date.now() - daysInactive * 24 * 60 * 60 * 1000);

    const result = await this.locationRepository
      .createQueryBuilder()
      .delete()
      .where('createdAt < :threshold', { threshold })
      .execute();

    this.logger.log(
      ` ${result.affected} positions inactives supprimées (> ${daysInactive} jours)`,
    );
    return result.affected || 0;
  }
}