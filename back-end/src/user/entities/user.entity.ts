import {Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, BeforeInsert, BeforeUpdate, OneToMany} from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Magasin } from '../../magasins/entities/magasin.entity';
import { NotificationToken } from '../../notifications/entities/notification-token.entity';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column({ unique: true })
    email: string;
    
    @Column()
    password: string;
    
    @Column()
    role: string;
    
    
    @Column({ type: 'varchar', nullable: true, length: 255 })
    resetPasswordToken: string | null;
    
    
    @Column({ type: 'timestamp', nullable: true })
    resetPasswordExpires: Date | null;

    @OneToMany(() => Magasin, magasin => magasin.proposeur)
    magasins: Magasin[];

    
    @OneToMany(() => NotificationToken, token => token.user)
    notificationTokens: NotificationToken[];
    
    @CreateDateColumn()
    createdAt: Date;

    @BeforeInsert()
    @BeforeUpdate()
    async hashPassword() {
        if (this.password && !this.password.startsWith('$2b$')) {
            const salt = await bcrypt.genSalt(10);
            this.password = await bcrypt.hash(this.password, salt);
        }
    }
}