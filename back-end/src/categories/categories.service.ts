import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categorie } from './entities/categorie.entity';
import { CategorieDto } from './dto/categorie.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Categorie)
    private readonly categorieRepository: Repository<Categorie>,
  ) {}

  async create(categorieDto: CategorieDto): Promise<Categorie> {
    const existing = await this.categorieRepository.findOne({
      where: { nom: categorieDto.nom },
    });

    if (existing) {
      throw new ConflictException('Une catégorie avec ce nom existe déjà');
    }

    const categorie = this.categorieRepository.create(categorieDto);
    return await this.categorieRepository.save(categorie);
  }

  async findAll(): Promise<Categorie[]> {
    return await this.categorieRepository.find({
      order: { nom: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Categorie> {
    const categorie = await this.categorieRepository.findOne({
      where: { id },
      relations: ['promotions'],
    });

    if (!categorie) {
      throw new NotFoundException(`Catégorie avec l'ID ${id} introuvable`);
    }

    return categorie;
  }

  async update(id: number, categorieDto: Partial<CategorieDto>): Promise<Categorie> {
    const categorie = await this.findOne(id);

    if (categorieDto.nom && categorieDto.nom !== categorie.nom) {
      const existing = await this.categorieRepository.findOne({
        where: { nom: categorieDto.nom },
      });

      if (existing) {
        throw new ConflictException('Une catégorie avec ce nom existe déjà');
      }
    }

    Object.assign(categorie, categorieDto);
    return await this.categorieRepository.save(categorie);
  }

  async remove(id: number): Promise<void> {
    const categorie = await this.findOne(id);
    await this.categorieRepository.remove(categorie);
  }
}