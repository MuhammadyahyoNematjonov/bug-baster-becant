import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { WorkshopService } from './event/event.service';
import { WorkshopController } from './event/event.controller';
import { WorkshopModule } from './event/event.module';

@Module({
  imports: [WorkshopModule],
  providers: [PrismaService, WorkshopService],
  controllers: [WorkshopController],
  
})
export class AppModule {}
