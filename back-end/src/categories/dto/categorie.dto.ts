import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class CategorieDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nom: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  description?: string;
}