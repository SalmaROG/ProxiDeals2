import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PromotionsController } from './promotions.controller';
import { PromotionsService } from './promotions.service';
import { Promotion } from './entities/promotion.entity';
import { Magasin } from '../magasins/entities/magasin.entity';
import { Categorie } from '../categories/entities/categorie.entity';
import { PromotionsGateway } from './promotions.gateway'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Promotion, Magasin, Categorie])  
  ],
  controllers: [PromotionsController],
  providers: [PromotionsService, PromotionsGateway], 
  exports: [PromotionsService, TypeOrmModule]
})
export class PromotionsModule {}