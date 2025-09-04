import { IsString, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateWorkshopDto {
  @ApiProperty({ example: 'AI Workshop' })
  @IsString() @IsNotEmpty() title: string;

  @ApiProperty({ example: 'Toshkent' })
  @IsString() @IsNotEmpty() location: string;

  @ApiProperty({ example: 'Sun\'iy intellekt bo‘yicha workshop' })
  @IsString() description: string;

  @ApiProperty({ example: '14:00', required: false })
  @IsOptional() @IsString() time?: string;

  @ApiProperty({ type: 'string', format: 'binary', required: false })
  @IsOptional() image?: string;
}
