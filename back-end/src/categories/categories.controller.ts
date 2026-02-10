import {Controller,Get,Post,Body,Patch,Param,Delete,HttpCode,HttpStatus,ParseIntPipe} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CategorieDto } from './dto/categorie.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() categorieDto: CategorieDto) {
    return this.categoriesService.create(categorieDto);
  }

  @Get()
  findAll() {
    return this.categoriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.categoriesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() categorieDto: Partial<CategorieDto>,
  ) {
    return this.categoriesService.update(id, categorieDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.categoriesService.remove(id);
  }
}