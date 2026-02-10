import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import {User} from './user/entities/user.entity';
import { Magasin } from './magasins/entities/magasin.entity'; 
import { Categorie } from './categories/entities/categorie.entity';
import { Promotion } from './promotions/entities/promotion.entity';
import { NotificationToken } from './notifications/entities/notification-token.entity';
import { UserLocation } from './tracking/entities/user-location.entity';
import { MailModule } from './mail/mail.module';
import { TrackingModule } from './tracking/tracking.module';
import { MagasinsController } from './magasins/magasins.controller';
import { MagasinsService } from './magasins/magasins.service';
import { MagasinsModule } from './magasins/magasins.module';
import { CategoriesModule } from './categories/categories.module';
import { NotificationsModule } from './notifications/notifications.module';
import { PromotionsModule } from './promotions/promotions.module';  
import { ProximityModule } from './proximity/proximity.module';
import { ScheduleModule } from '@nestjs/schedule';


@Module({
  imports: [
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'ProxiDeals',
      entities: [User, Magasin, Categorie, Promotion,NotificationToken,UserLocation],
      synchronize: true,
    }),
    AuthModule,UserModule, MailModule, TrackingModule, MagasinsModule, CategoriesModule,PromotionsModule, NotificationsModule, ProximityModule],
  controllers: [AppController, MagasinsController],
  providers: [AppService, MagasinsService],
})
export class AppModule {}
