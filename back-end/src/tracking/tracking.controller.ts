import {Controller,Post,Get,Delete,Body,UseGuards,Request,UnauthorizedException,} from '@nestjs/common';
import { TrackingService } from './tracking.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateLocationDto } from './dto/update-location.dto';

@Controller('tracking')
export class TrackingController {
  constructor(private readonly trackingService: TrackingService) {}

  @Post('location')
  @UseGuards(JwtAuthGuard)
  async updateLocation(
    @Body() locationDto: UpdateLocationDto,
    @Request() req,
  ) {
    
    if (!req.user) {
      console.error('req.user est undefined');
      throw new UnauthorizedException('Token invalide');
    }

    console.log('req.user:', req.user);

    
    const userId = req.user.userId || req.user.id || req.user.sub;

    if (!userId) {
      console.error('userId introuvable dans req.user');
      throw new UnauthorizedException('userId manquant dans le token');
    }

    const location = await this.trackingService.updateLocation(
      userId,
      locationDto,
    );

    return {
      success: true,
      message: 'Position mise à jour',
      data: location,
    };
  }

  @Get('my-location')
  @UseGuards(JwtAuthGuard)
  async getMyLocation(@Request() req) {
    const userId = req.user.userId || req.user.id || req.user.sub;
    
    const location = await this.trackingService.getLastLocation(userId);
    
    return {
      success: true,
      data: location,
    };
  }

  @Delete('my-location')
  @UseGuards(JwtAuthGuard)
  async deleteMyLocation(@Request() req) {
    const userId = req.user.userId || req.user.id || req.user.sub;
    
    await this.trackingService.deleteUserLocation(userId);
    
    return {
      success: true,
      message: 'Position supprimée',
    };
  }
}