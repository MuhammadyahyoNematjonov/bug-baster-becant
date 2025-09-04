import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWorkshopDto } from './dto/dto.event';

@Injectable()
export class WorkshopService {
  constructor(private prisma: PrismaService) {}
async createWorkshop(dto: CreateWorkshopDto) {
  return this.prisma.workshop.create({
    data: {
      title: dto.title,
      location: dto.location,
      description: dto.description,
      time: dto.time || new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      image: dto.image || '', // agar undefined bo‘lsa bo‘sh string beramiz
    },
  });
}

  async getAllWorkshops() {
    return this.prisma.workshop.findMany();
  }

  async getWorkshopById(id: number) {
    return this.prisma.workshop.findUnique({ where: { id } });
  }

  async deleteWorkshop(id: number) {
    return this.prisma.workshop.delete({ where: { id } });
  }
}
