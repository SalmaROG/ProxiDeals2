import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MagasinsController } from './magasins.controller';
import { MagasinsService } from './magasins.service';
import { Magasin } from './entities/magasin.entity';
import { User } from '../user/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Magasin, User])  
  ],
  controllers: [MagasinsController],
  providers: [MagasinsService],
  exports: [MagasinsService, TypeOrmModule]
})
export class MagasinsModule {}