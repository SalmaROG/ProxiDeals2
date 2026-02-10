import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Promotion } from '../../promotions/entities/promotion.entity';

@Entity('categories')
export class Categorie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  nom: string;

  @Column({ nullable: true })
  description: string;
  
  //Relations
  @ManyToMany(() => Promotion, promotion => promotion.categories)
  promotions: Promotion[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}