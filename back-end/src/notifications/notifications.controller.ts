import {Controller,Post,Body,Delete,Param,UseGuards,Request,NotFoundException,} from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotificationToken } from './entities/notification-token.entity';

@Controller('notifications')
export class NotificationsController {
  constructor(
    private readonly notificationsService: NotificationsService,

    @InjectRepository(NotificationToken)
    private readonly tokenRepository: Repository<NotificationToken>,
  ) {}


  @Post('register-token')
  @UseGuards(JwtAuthGuard)
  async registerToken(
    @Body('expoPushToken') expoPushToken: string,
    @Request() req,
  ) {
    const userId = req.user.userId;

    const token = await this.notificationsService.registerToken(
      userId,
      expoPushToken,
    );

    return {
      success: true,
      message: 'Token enregistré avec succès',
      token: {
        id: token.id,
        token: token.token,
        createdAt: token.createdAt,
      },
    };
  }

 
  @Delete('unregister-token/:token')
  @UseGuards(JwtAuthGuard)
  async unregisterToken(@Param('token') token: string) {
    await this.notificationsService.unregisterToken(token);

    return {
      success: true,
      message: 'Token supprimé avec succès',
    };
  }

  
  @Post('test')
  @UseGuards(JwtAuthGuard)
  async testNotification(@Request() req) {
    const userId = req.user.userId;
    console.log('🧪 Test notification pour user:', userId);

    
    const tokenEntity = await this.tokenRepository.findOne({
      where: { user: { id: userId } },
    });

    if (!tokenEntity) {
      throw new NotFoundException('Aucun token Expo trouvé pour cet utilisateur');
    }

    await this.notificationsService.sendToUser(
      tokenEntity.token, 
      'Test Notification',
      'Ceci est un test de notification push',
      { type: 'test' },
    );

    return {
      success: true,
      message: 'Notification de test envoyée',
    };
  }
}
