import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {User} from './entities/user.entity';
import * as crypto from 'crypto';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) {}

    create(user: Partial<User>) {
      const entity = this.userRepository.create(user);
      return this.userRepository.save(entity);
    }

    findByEmail(email: string) {
        return this.userRepository.findOne({where: {email}});
    }

    async findById(id: number): Promise<User | null> {
        return this.userRepository.findOne({where: {id}});
    }

    async createPasswordResetToken(email: string): Promise<string> {
        const user = await this.findByEmail(email);
        
        if (!user) {
            throw new Error('User not found');
        }

        const resetToken = crypto.randomBytes(32).toString('hex');
        
        const hashedToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');

        const expirationDate = new Date();
        expirationDate.setHours(expirationDate.getHours() + 1);

        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = expirationDate;
        
        await this.userRepository.save(user);

        return resetToken;
    }

    async findByResetToken(token: string): Promise<User | null> {
        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        const user = await this.userRepository.findOne({
            where: {
                resetPasswordToken: hashedToken,
            },
        });

        return user;
    }

    async resetPassword(token: string, newPassword: string): Promise<void> {
        const user = await this.findByResetToken(token);
        
        if (!user) {
            throw new Error('Invalid or expired token');
        }

        const now = new Date();
        if (!user.resetPasswordExpires || user.resetPasswordExpires < now) {
            throw new Error('Token has expired');
        }

        user.password = newPassword;
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;
        
        await this.userRepository.save(user);
    }

    
    async updateUser(id: number, userData: Partial<User>): Promise<User> {
        const user = await this.findById(id);
        
        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        
        await this.userRepository.update(id, userData);
        return user;
    }

    async deleteUser(id: number): Promise<void> {
        const result = await this.userRepository.delete(id);
        
        if (result.affected === 0) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
    }

    async findAll(): Promise<User[]> {
        return this.userRepository.find({
            select: ['id', 'email', 'role', 'createdAt'],
        });
    }
}