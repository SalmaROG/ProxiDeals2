import { Entity, PrimaryGeneratedColumn,Column, CreateDateColumn, Index,ManyToOne,JoinColumn} from 'typeorm';
import { User } from '../../user/entities/user.entity';

@Entity('user_locations')
@Index(['userId'], { unique: true }) 
export class UserLocation {
  @PrimaryGeneratedColumn()
  id: number;


  @Index()
  @Column()
  userId: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;


  @Index({ spatial: true })
  @Column({
    type: 'geometry',
    spatialFeatureType: 'Point',
    srid: 4326,
  })
  location: {
    type: 'Point';
    coordinates: [number, number];
  };

  @Column({ type: 'float', nullable: true })
  accuracy?: number;

  @Column({ type: 'float', nullable: true })
  speed?: number; 

  @Column({ type: 'float', nullable: true })
  altitude?: number; 

  @CreateDateColumn()
  createdAt: Date;
}