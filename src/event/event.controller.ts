import {
  Controller,
  Post,
  Body,
  UploadedFile,
  UseInterceptors,
  Get,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { WorkshopService } from './event.service';
import { CreateWorkshopDto } from './dto/dto.event';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';

@ApiTags('workshops')
@Controller('api/workshops')
export class WorkshopController {
  constructor(private workshopService: WorkshopService) {}

  @Post('upload')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  async createWorkshop(
    @Body() dto: CreateWorkshopDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    dto.image = file ? file.filename : '';
    if (!dto.time) {
      dto.time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    }
    return this.workshopService.createWorkshop(dto);
  }

  @Get()
  getAllWorkshops() {
    return this.workshopService.getAllWorkshops();
  }

  @Get(':id')
  getWorkshopById(@Param('id', ParseIntPipe) id: number) {
    return this.workshopService.getWorkshopById(id);
  }

  @Delete(':id')
  deleteWorkshop(@Param('id', ParseIntPipe) id: number) {
    return this.workshopService.deleteWorkshop(id);
  }
}
