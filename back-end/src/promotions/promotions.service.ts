import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { Promotion } from './entities/promotion.entity';
import { PromotionDto } from './dto/promotion.dto';
import { Magasin } from '../magasins/entities/magasin.entity';
import { Categorie } from '../categories/entities/categorie.entity';
import { PromotionsGateway } from './promotions.gateway'; 

@Injectable()
export class PromotionsService {
  constructor(
    @InjectRepository(Promotion)
    private readonly promotionRepository: Repository<Promotion>,
    @InjectRepository(Magasin)
    private readonly magasinRepository: Repository<Magasin>,
    @InjectRepository(Categorie)
    private readonly categorieRepository: Repository<Categorie>,
    private readonly promotionsGateway: PromotionsGateway, 
  ) {}

  async create(promotionDto: PromotionDto): Promise<Promotion> {
    const magasin = await this.magasinRepository.findOneBy({
      id: promotionDto.magasinId,
    });

    if (!magasin) {
      throw new NotFoundException('Magasin introuvable');
    }

    if (new Date(promotionDto.dateDebut) >= new Date(promotionDto.dateFin)) {
      throw new BadRequestException('La date de début doit être antérieure à la date de fin');
    }

    let categories: Categorie[] = [];
    if (promotionDto.categorieIds && promotionDto.categorieIds.length > 0) {
      categories = await this.categorieRepository.findBy({
        id: In(promotionDto.categorieIds),
      });

      if (categories.length !== promotionDto.categorieIds.length) {
        throw new NotFoundException('Une ou plusieurs catégories sont introuvables');
      }
    }

    const promotion = this.promotionRepository.create({
      titre: promotionDto.titre,
      description: promotionDto.description,
      dateDebut: new Date(promotionDto.dateDebut),
      dateFin: new Date(promotionDto.dateFin),
      isActive: promotionDto.isActive ?? true,
      tauxReduction: promotionDto.tauxReduction,
      magasinId: promotionDto.magasinId,
      categories:categories,
    });

    const savedPromotion = await this.promotionRepository.save(promotion);

    
    const fullPromotion = await this.promotionRepository.findOne({
      where: { id: savedPromotion.id },
      relations: ['magasin', 'categories'],
    });

  
    if (fullPromotion) {
      this.promotionsGateway.emitNewPromotion({
        id: fullPromotion.id,
        titre: fullPromotion.titre,
        description: fullPromotion.description,
        tauxReduction: fullPromotion.tauxReduction,
        dateDebut: fullPromotion.dateDebut,
        dateFin: fullPromotion.dateFin,
        isActive: fullPromotion.isActive,
        magasin: {
          id: fullPromotion.magasin?.id,
          nom: fullPromotion.magasin?.nom,
          description: fullPromotion.magasin?.description,
          latitude: fullPromotion.magasin?.geom?.coordinates[1],
          longitude: fullPromotion.magasin?.geom?.coordinates[0],
        },
        categories: fullPromotion.categories?.map(cat => ({
          id: cat.id,
          nom: cat.nom,
        })),
      });

    }

    return savedPromotion;
  }

  async findAll(): Promise<Promotion[]> {
    return await this.promotionRepository.find({
      relations: ['magasin', 'categories'],
      order: { createdAt: 'DESC' },
    });
  }

  async findActive(): Promise<Promotion[]> {
    const now = new Date();
    return await this.promotionRepository.find({
      where: {
        isActive: true,
        dateDebut: LessThanOrEqual(now),
        dateFin: MoreThanOrEqual(now),
      },
      relations: ['magasin', 'categories'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Promotion> {
    const promotion = await this.promotionRepository.findOne({
      where: { id },
      relations: ['magasin', 'magasin.proposeur', 'categories'],
    });

    if (!promotion) {
      throw new NotFoundException(`Promotion avec l'ID ${id} introuvable`);
    }

    return promotion;
  }

  async findByMagasin(magasinId: number): Promise<Promotion[]> {
    return await this.promotionRepository.find({
      where: { magasinId },
      relations: ['categories'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByUser(userId: number): Promise<Promotion[]> {
    return await this.promotionRepository
      .createQueryBuilder('promotion')
      .innerJoinAndSelect('promotion.magasin', 'magasin')
      .leftJoinAndSelect('promotion.categories', 'categories')
      .where('magasin.proposeurId = :userId', { userId })
      .orderBy('promotion.createdAt', 'DESC')
      .getMany();
  }

  async findByCategorie(categorieId: number): Promise<Promotion[]> {
    return await this.promotionRepository
      .createQueryBuilder('promotion')
      .leftJoinAndSelect('promotion.magasin', 'magasin')
      .leftJoinAndSelect('promotion.categories', 'categories')
      .where('categories.id = :categorieId', { categorieId })
      .orderBy('promotion.createdAt', 'DESC')
      .getMany();
  }

  async update(id: number, promotionDto: Partial<PromotionDto>): Promise<Promotion> {
    const promotion = await this.findOne(id);

    if (promotionDto.dateDebut && promotionDto.dateFin) {
      if (new Date(promotionDto.dateDebut) >= new Date(promotionDto.dateFin)) {
        throw new BadRequestException('La date de début doit être antérieure à la date de fin');
      }
    }

    if (promotionDto.categorieIds) {
      const categories = await this.categorieRepository.findBy({
        id: In(promotionDto.categorieIds),
      });

      if (categories.length !== promotionDto.categorieIds.length) {
        throw new NotFoundException('Une ou plusieurs catégories sont introuvables');
      }

      promotion.categories = categories;
      delete promotionDto.categorieIds;
    }

    if (promotionDto.dateDebut) {
      promotion.dateDebut = new Date(promotionDto.dateDebut);
      delete promotionDto.dateDebut;
    }

    if (promotionDto.dateFin) {
      promotion.dateFin = new Date(promotionDto.dateFin);
      delete promotionDto.dateFin;
    }

    Object.assign(promotion, promotionDto);
    return await this.promotionRepository.save(promotion);
  }

  async remove(id: number): Promise<void> {
    const promotion = await this.findOne(id);
    await this.promotionRepository.remove(promotion);
  }

  async toggleActive(id: number): Promise<Promotion> {
    const promotion = await this.findOne(id);
    promotion.isActive = !promotion.isActive;
    return await this.promotionRepository.save(promotion);
  }
}