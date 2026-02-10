import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Magasin } from './entities/magasin.entity';
import { MagasinDto } from './dto/magasin.dto';
import { User } from '../user/entities/user.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class MagasinsService {
  constructor(
    @InjectRepository(Magasin)
    private readonly magasinRepository: Repository<Magasin>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(magasinDto: MagasinDto): Promise<Magasin> {
    console.log('Création magasin:', magasinDto);

    const user = await this.userRepository.findOneBy({
      id: magasinDto.proposeurId,
    });

    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }

    if (user.role !== 'merchant' && user.role !== 'admin') {
      throw new ForbiddenException('Seuls les marchands et admins peuvent créer des magasins');
    }

    const magasin = this.magasinRepository.create({
      nom: magasinDto.nom,
      description: magasinDto.description,
      telephone: magasinDto.telephone,
      logo: magasinDto.logo,
      proposeurId: magasinDto.proposeurId,
      geom: {
        type: 'Point',
        coordinates: [magasinDto.longitude, magasinDto.latitude],
      } as any,
    });

    return await this.magasinRepository.save(magasin);
  }

  async findAll(): Promise<Magasin[]> {
    return await this.magasinRepository.find({
      relations: ['proposeur'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Magasin> {
    const magasin = await this.magasinRepository.findOne({
      where: { id },
      relations: ['proposeur', 'promotions'],
    });

    if (!magasin) {
      throw new NotFoundException(`Magasin avec l'ID ${id} introuvable`);
    }

    return magasin;
  }

  async findByUser(userId: number): Promise<Magasin[]> {

    const magasins = await this.magasinRepository.find({
      where: { proposeurId: userId },
      relations: ['promotions'],
      order: { createdAt: 'DESC' },
    });

    return magasins;
  }

  async update(id: number, magasinDto: Partial<MagasinDto>): Promise<Magasin> {
    const magasin = await this.findOne(id);

    if (magasinDto.logo && magasin.logo && magasinDto.logo !== magasin.logo) {
      this.deleteLogoFile(magasin.logo);
    }

    if (magasinDto.longitude !== undefined && magasinDto.latitude !== undefined) {
      magasin.geom = {
        type: 'Point',
        coordinates: [magasinDto.longitude, magasinDto.latitude],
      } as any;
      delete magasinDto.longitude;
      delete magasinDto.latitude;
    }

    Object.assign(magasin, magasinDto);
    return await this.magasinRepository.save(magasin);
  }

  async remove(id: number): Promise<void> {
    const magasin = await this.findOne(id);

    if (magasin.logo) {
      this.deleteLogoFile(magasin.logo);
    }

    await this.magasinRepository.remove(magasin);
  }

  async findNearby(
    longitude: number,
    latitude: number,
    radiusKm: number = 5,
  ): Promise<Magasin[]> {
    return await this.magasinRepository
      .createQueryBuilder('magasin')
      .leftJoinAndSelect('magasin.proposeur', 'proposeur')
      .where(
        `ST_DWithin(
          magasin.geom::geography,
          ST_SetSRID(ST_MakePoint(:longitude, :latitude), 4326)::geography,
          :radius
        )`,
        {
          longitude,
          latitude,
          radius: radiusKm * 1000,
        },
      )
      .orderBy(
        `ST_Distance(
          magasin.geom::geography,
          ST_SetSRID(ST_MakePoint(:longitude, :latitude), 4326)::geography
        )`,
      )
      .setParameters({ longitude, latitude })
      .getMany();
  }

  
  async findWithActivePromotions(
    longitude?: number,
    latitude?: number,
    radiusKm: number = 10,
  ): Promise<any[]> {
  
    const query = this.magasinRepository
      .createQueryBuilder('magasin')
      .leftJoinAndSelect('magasin.promotions', 'promotion')
      .leftJoinAndSelect('promotion.categories', 'categories')
      .leftJoinAndSelect('magasin.proposeur', 'proposeur')
      .where('promotion.isActive = :isActive', { isActive: true })
      .andWhere('promotion.dateFin >= :now', { now: new Date() });

    if (longitude !== undefined && latitude !== undefined) {
      query
        .andWhere(
          `ST_DWithin(
            magasin.geom::geography,
            ST_SetSRID(ST_MakePoint(:longitude, :latitude), 4326)::geography,
            :radius
          )`,
          {
            longitude,
            latitude,
            radius: radiusKm * 1000,
          },
        )
        .addSelect(
          `ST_Distance(
            magasin.geom::geography,
            ST_SetSRID(ST_MakePoint(:longitude, :latitude), 4326)::geography
          )`,
          'distance',
        )
        .orderBy('distance', 'ASC')
        .setParameters({ longitude, latitude });
    } else {
      query.orderBy('magasin.createdAt', 'DESC');
    }

    const magasins = await query.getMany();
    return magasins.map((magasin) => ({
      id: magasin.id,
      nom: magasin.nom,
      description: magasin.description,
      telephone: magasin.telephone,
      logo: magasin.logo,
      latitude: magasin.geom.coordinates[1],
      longitude: magasin.geom.coordinates[0],
      promotions: magasin.promotions?.map((promo) => ({
        id: promo.id,
        titre: promo.titre,
        description: promo.description,
        tauxReduction: promo.tauxReduction,
        dateDebut: promo.dateDebut,
        dateFin: promo.dateFin,
        categories: promo.categories?.map(cat => ({   
           id: cat.id,
          nom: cat.nom,   
    })) || [],
      })),
      proposeur: {
        id: magasin.proposeur?.id,
        email: magasin.proposeur?.email,
      },
    }));
  }


  async findNearbyWithDistance(
    longitude: number,
    latitude: number,
    maxDistanceMeters: number,
  ): Promise<any[]> {
    

    const result = await this.magasinRepository
      .createQueryBuilder('magasin')
      .leftJoinAndSelect('magasin.promotions', 'promotion')
      .leftJoinAndSelect('promotion.categories', 'categories')
      .leftJoinAndSelect('magasin.proposeur', 'proposeur')
    
      .addSelect(
        `ST_Distance(
          magasin.geom::geography,
          ST_SetSRID(ST_MakePoint(:longitude, :latitude), 4326)::geography
        )`,
        'distance',
      )
     
      .where(
        `ST_DWithin(
          magasin.geom::geography,
          ST_SetSRID(ST_MakePoint(:longitude, :latitude), 4326)::geography,
          :maxDistance
        )`,
        { longitude, latitude, maxDistance: maxDistanceMeters },
      )
      
      .andWhere('promotion.isActive = :isActive', { isActive: true })
      .andWhere('promotion.dateFin >= :now', { now: new Date() })
      
      .orderBy('distance', 'ASC')
      .setParameters({ longitude, latitude })
      .getRawAndEntities();

    return result.entities.map((magasin, index) => ({
      id: magasin.id,
      nom: magasin.nom,
      description: magasin.description,
      telephone: magasin.telephone,
      logo: magasin.logo,
      latitude: magasin.geom.coordinates[1],
      longitude: magasin.geom.coordinates[0],
      distance: parseFloat(result.raw[index].distance), 
      promotions: magasin.promotions?.map((promo) => ({
        id: promo.id,
        titre: promo.titre,
        description: promo.description,
        tauxReduction: promo.tauxReduction,
        dateDebut: promo.dateDebut,
        dateFin: promo.dateFin,
        categories: promo.categories?.map(cat => ({   
           id: cat.id,
           nom: cat.nom,  
    })) || [],
      })),
      proposeur: {
        id: magasin.proposeur?.id,
        email: magasin.proposeur?.email,
      },
    }));
  }

  private deleteLogoFile(logoPath: string): void {
    try {
      const fullPath = path.join(process.cwd(), logoPath);

      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
        console.log('Logo supprimé:', fullPath);
      }
    } catch (error) {
      console.error('Erreur suppression logo:', error);
    }
  }
}