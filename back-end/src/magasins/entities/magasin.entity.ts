import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Promotion } from '../../promotions/entities/promotion.entity';

@Entity('magasins')
export class Magasin {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nom: string;

  @Column({ type: 'text', nullable: true })
  description: string;

 
  @Column({
    type: 'geometry',
    spatialFeatureType: 'Point',
    srid: 4326
  })
  geom: {
    type: 'Point';
    coordinates: [number, number]; 
  };


  @Column({ nullable: true })
  telephone: string;

  @Column({ nullable: true })
  logo: string;

  //Relation:Un magasin appartient à un user (marchant)
  @ManyToOne(() => User, user => user.magasins, { onDelete: 'CASCADE' })
  proposeur: User;

  @Column()
  proposeurId: number;

  //Relation :Un magasin a plusieurs promotions
  @OneToMany(() => Promotion, promotion => promotion.magasin)
  promotions: Promotion[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}