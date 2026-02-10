import {Controller,Get,Post,Body,Patch,Param,Delete,HttpCode,HttpStatus,ParseIntPipe,Query,UseInterceptors,UploadedFile,UsePipes,ValidationPipe,} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MagasinsService } from './magasins.service';
import { MagasinDto } from './dto/magasin.dto';
import { multerConfig } from '../config/multer.config';

@Controller('magasins')
export class MagasinsController {
  constructor(private readonly magasinsService: MagasinsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FileInterceptor('logo', multerConfig))
  async create(
    @Body() magasinDto: MagasinDto,
    @UploadedFile() logo?: Express.Multer.File,
  ) {
    if (logo) {
      magasinDto.logo = `/uploads/logos/${logo.filename}`;
    }
    return this.magasinsService.create(magasinDto);
  }

  @Get()
  findAll() {
    return this.magasinsService.findAll();
  }

  @Get('with-promotions')
  @UsePipes(new ValidationPipe({ transform: false, validateCustomDecorators: false }))
  async findWithActivePromotions(
    @Query('longitude') longitude?: string,
    @Query('latitude') latitude?: string,
    @Query('radius') radius?: string,
  ) {
    console.log('📡 Query params reçus:', { longitude, latitude, radius });

    const lng = longitude ? parseFloat(longitude) : undefined;
    const lat = latitude ? parseFloat(latitude) : undefined;
    const rad = radius ? parseFloat(radius) : undefined;

    console.log('Paramètres convertis:', { lng, lat, rad });

    if (longitude && isNaN(lng!)) {
      return { error: 'longitude must be a valid number' };
    }
    if (latitude && isNaN(lat!)) {
      return { error: 'latitude must be a valid number' };
    }
    if (radius && isNaN(rad!)) {
      return { error: 'radius must be a valid number' };
    }

    return this.magasinsService.findWithActivePromotions(lng, lat, rad);
  }

  
  @Get('nearby-with-distance')
  @UsePipes(new ValidationPipe({ transform: false, validateCustomDecorators: false }))
  async findNearbyWithDistance(
    @Query('longitude') longitude: string,
    @Query('latitude') latitude: string,
    @Query('maxDistance') maxDistance?: string,
  ) {
    console.log('nearby-with-distance params:', { longitude, latitude, maxDistance });

    const lng = parseFloat(longitude);
    const lat = parseFloat(latitude);
    const maxDist = maxDistance ? parseFloat(maxDistance) : 5000; 
    if (isNaN(lng) || isNaN(lat)) {
      return { error: 'Invalid coordinates' };
    }

    return this.magasinsService.findNearbyWithDistance(lng, lat, maxDist);
  }

  @Get('nearby')
  findNearby(
    @Query('longitude') longitude: string,
    @Query('latitude') latitude: string,
    @Query('radius') radius?: string,
  ) {
    const lng = parseFloat(longitude);
    const lat = parseFloat(latitude);
    const rad = radius ? parseFloat(radius) : undefined;

    return this.magasinsService.findNearby(lng, lat, rad);
  }

  @Get('user/:userId')
  findByUser(@Param('userId', ParseIntPipe) userId: number) {
    return this.magasinsService.findByUser(userId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.magasinsService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('logo', multerConfig))
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() magasinDto: Partial<MagasinDto>,
    @UploadedFile() logo?: Express.Multer.File,
  ) {
    if (logo) {
      magasinDto.logo = `/uploads/logos/${logo.filename}`;
    }
    return this.magasinsService.update(id, magasinDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.magasinsService.remove(id);
  }
}