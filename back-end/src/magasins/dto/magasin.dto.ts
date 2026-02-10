import { IsString, IsNotEmpty, IsOptional, MaxLength, IsNumber} from 'class-validator';


export class MagasinDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  nom: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsNotEmpty()
  latitude: number;

  @IsNumber()
  @IsNotEmpty()
  longitude: number;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  telephone?: string;

  @IsString()
  @IsOptional()
  logo?: string;

  @IsString()
  @IsNotEmpty()
  proposeurId: number;
}