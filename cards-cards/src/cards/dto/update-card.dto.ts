import { IsInt, IsOptional, IsString, IsUrl, Min } from 'class-validator';

export class UpdateCardDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  nivelPoder?: number;

  @IsOptional()
  @IsUrl()
  imagenUrl?: string;

  @IsOptional()
  @IsInt()
  typeId?: number;

  @IsOptional()
  @IsInt()
  cityId?: number;
}
