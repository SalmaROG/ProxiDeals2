import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { Magasin } from '../../magasins/entities/magasin.entity';
import { Categorie } from '../../categories/entities/categorie.entity';

@Entity('promotions')
export class Promotion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titre: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'date' })
  dateDebut: Date;

  @Column({ type: 'date' })
  dateFin: Date;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  tauxReduction: number;

  //Relation:une promotion appartient à un magasin
  @ManyToOne(() => Magasin, magasin => magasin.promotions, { onDelete: 'CASCADE' })
  magasin: Magasin;

  @Column()
  magasinId: number;

  //Relation:une promotion a plusieurs catégories
  @ManyToMany(() => Categorie, categorie => categorie.promotions)
  @JoinTable({
    name: 'promotion_categories',
    joinColumn: { name: 'promotionId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'categorieId', referencedColumnName: 'id' }
  })
  categories: Categorie[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}

