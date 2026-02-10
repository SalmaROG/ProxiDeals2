import { IsString, IsNotEmpty, IsOptional, MaxLength, IsBoolean, IsNumber, IsDateString, IsUUID, IsArray, Min, Max } from 'class-validator';

export class PromotionDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  titre: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsDateString()
  @IsNotEmpty()
  dateDebut: string;

  @IsDateString()
  @IsNotEmpty()
  dateFin: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Max(100)
  tauxReduction: number;

  @IsUUID()
  @IsNotEmpty()
  magasinId: number;

  @IsArray()
  @IsUUID('4', { each: true })
  @IsOptional()
  categorieIds?: number[];
}