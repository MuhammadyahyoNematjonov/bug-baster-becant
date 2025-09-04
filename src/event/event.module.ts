import { Module } from '@nestjs/common';
import { WorkshopService } from './event.service';
import { WorkshopController } from './event.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [WorkshopController],
  providers: [WorkshopService, PrismaService],
})
export class WorkshopModule {}
