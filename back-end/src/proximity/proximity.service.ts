import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';
import { Magasin } from '../magasins/entities/magasin.entity';
import { TrackingService } from '../tracking/tracking.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class ProximityService {
  private readonly logger = new Logger(ProximityService.name);
  private readonly PROXIMITY_RADIUS = 500; 
  
 
  private sentNotifications = new Map<string, number>();
  private readonly NOTIFICATION_COOLDOWN = 60 * 60 * 1000; 

  constructor(
    @InjectRepository(Magasin)
    private readonly magasinRepository: Repository<Magasin>,
    private readonly trackingService: TrackingService,
    private readonly notificationsService: NotificationsService,
  ) {}

 
  @Cron(CronExpression.EVERY_5_MINUTES)
  async checkProximity() {
    this.logger.log('🔍 Vérification de proximité...');

    try {
      const activeUsers = await this.trackingService.getActiveUsers(10);
      this.logger.log(`👥 ${activeUsers.length} utilisateurs actifs`);

      for (const location of activeUsers) {
        const [lng, lat] = location.location.coordinates;
        
        await this.checkUserProximity(
          location.userId,
          Number(lat),
          Number(lng),
        );
      }
    } catch (error) {
      this.logger.error(`Erreur checkProximity:`, error);
    }
  }

  
  private canSendNotification(userId: number, promoId: number): boolean {
    const key = `${userId}-${promoId}`;
    const lastSent = this.sentNotifications.get(key);
    
    if (!lastSent) {
      return true;
    }

    const now = Date.now();
    return (now - lastSent) > this.NOTIFICATION_COOLDOWN;
  }

 
  private markNotificationSent(userId: number, promoId: number): void {
    const key = `${userId}-${promoId}`;
    this.sentNotifications.set(key, Date.now());
  }

  
  async checkUserProximity(userId: number, lat: number, lng: number): Promise<void> {
    try {
      const nearbyMagasins = await this.magasinRepository
        .createQueryBuilder('magasin')
        .leftJoinAndSelect('magasin.promotions', 'promotion')
        .where(
          `ST_DWithin(
            magasin.geom::geography,
            ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography,
            :radius
          )`,
          { lng, lat, radius: this.PROXIMITY_RADIUS },
        )
        .andWhere('promotion.isActive = :isActive', { isActive: true })
        .andWhere('promotion.dateFin >= :now', { now: new Date() })
        .getMany();

      

      for (const magasin of nearbyMagasins) {
        for (const promo of magasin.promotions || []) {
         
          if (this.canSendNotification(userId, promo.id)) {
            await this.notificationsService.sendProximityNotification(
              userId,
              magasin.nom,
              promo.titre,
              promo.tauxReduction,
              magasin.id,
              promo.id,
            );
            
       
            this.markNotificationSent(userId, promo.id);
            
            this.logger.log(`Notification envoyée: ${magasin.nom} - ${promo.titre} → user ${userId}`);
          } else {
            this.logger.debug(`Notification ignorée (cooldown): ${magasin.nom} → user ${userId}`);
          }
        }
      }
    } catch (error) {
      this.logger.error(`Erreur checkUserProximity:`, error);
    }
  }

  async checkUserProximityNow(userId: number): Promise<number> {
    try {
      const lastLocation = await this.trackingService.getLastLocation(userId);

      if (!lastLocation) {
        this.logger.warn(` Aucune position pour user ${userId}`);
        return 0;
      }

      const [lng, lat] = lastLocation.location.coordinates;
      await this.checkUserProximity(userId, Number(lat), Number(lng));

      return 1;
    } catch (error) {
      this.logger.error(`Erreur checkUserProximityNow:`, error);
      return 0;
    }
  }

 
  async findNearbyMagasins(userId: number): Promise<any[]> {
    try {
      const lastLocation = await this.trackingService.getLastLocation(userId);

      if (!lastLocation) {
        return [];
      }

      const [lng, lat] = lastLocation.location.coordinates;

      const nearbyMagasins = await this.magasinRepository
        .createQueryBuilder('magasin')
        .leftJoinAndSelect('magasin.promotions', 'promotion')
        .where(
          `ST_DWithin(
            magasin.geom::geography,
            ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography,
            :radius
          )`,
          { lng, lat, radius: this.PROXIMITY_RADIUS },
        )
        .andWhere('promotion.isActive = :isActive', { isActive: true })
        .andWhere('promotion.dateFin >= :now', { now: new Date() })
        .getMany();

      return nearbyMagasins;
    } catch (error) {
      this.logger.error(`Erreur findNearbyMagasins:`, error);
      return [];
    }
  }

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  cleanupNotificationCache() {
    this.logger.log(' Nettoyage du cache de notifications');
    this.sentNotifications.clear();
  }
}