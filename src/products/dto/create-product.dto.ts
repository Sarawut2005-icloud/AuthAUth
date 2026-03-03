import { IsNotEmpty, IsNumber, IsString, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer'; // เพิ่มตัวนี้เข้ามา

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  @Type(() => Number) // บังคับให้แปลงค่าที่รับมาเป็นตัวเลขก่อนตรวจสอบ
  price: number;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  @Type(() => Number) // บังคับให้แปลงค่าเป็นตัวเลข
  stock: number;

  @IsString()
  @IsOptional()
  category: string;
}