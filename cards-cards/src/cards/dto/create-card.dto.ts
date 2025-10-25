import { IsInt, IsOptional, IsString, IsUrl, Min } from 'class-validator';

export class CreateCardDto {
  @IsString()
  nombre: string;

  @IsInt()
  @Min(0)
  nivelPoder: number;

  @IsInt()
  typeId: number;

  @IsInt()
  cityId: number;

  @IsOptional()
  @IsUrl()
  imagenUrl?: string;
}
