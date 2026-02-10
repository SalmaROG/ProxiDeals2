import { Controller, Post, UseGuards, Request, Get } from '@nestjs/common';
import { ProximityService } from './proximity.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('proximity')
export class ProximityController {
  constructor(private readonly proximityService: ProximityService) {}

  @Post('check-now')
  @UseGuards(JwtAuthGuard)
  async checkNow(@Request() req) {
    const userId = req.user.userId;
    const count = await this.proximityService.checkUserProximityNow(userId);
    
    return {
      success: true,
      message: `Vérification effectuée`,
      checked: count,
    };
  }

  @Get('nearby')
  @UseGuards(JwtAuthGuard)
  async getNearby(@Request() req) {
    const userId = req.user.userId;
    const magasins = await this.proximityService.findNearbyMagasins(userId);
    
    return {
      success: true,
      count: magasins.length,
      magasins,
    };
  }
}