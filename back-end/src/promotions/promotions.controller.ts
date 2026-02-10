import {Controller,Get,Post,Body,Patch,Param,Delete,HttpCode,HttpStatus,ParseIntPipe,} from '@nestjs/common';
import { PromotionsService } from './promotions.service';
import { PromotionDto } from './dto/promotion.dto';

@Controller('promotions')
export class PromotionsController {
  constructor(private readonly promotionsService: PromotionsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() promotionDto: PromotionDto) {
    return this.promotionsService.create(promotionDto);
  }

  @Get()
  findAll() {
    return this.promotionsService.findAll();
  }

  @Get('active')
  findActive() {
    return this.promotionsService.findActive();
  }

  @Get('magasin/:magasinId')
  findByMagasin(@Param('magasinId', ParseIntPipe) magasinId: number) {
    return this.promotionsService.findByMagasin(magasinId);
  }

  @Get('categorie/:categorieId')
  findByCategorie(@Param('categorieId', ParseIntPipe) categorieId: number) {
    return this.promotionsService.findByCategorie(categorieId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.promotionsService.findOne(id);
  }

  @Get('user/:userId')
  findByUser(@Param('userId', ParseIntPipe) userId: number) {
    return this.promotionsService.findByUser(userId);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() promotionDto: Partial<PromotionDto>,
  ) {
    return this.promotionsService.update(id, promotionDto);
  }

  @Patch(':id/toggle-active')
  toggleActive(@Param('id', ParseIntPipe) id: number) {
    return this.promotionsService.toggleActive(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.promotionsService.remove(id);
  }
}