import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';

@Injectable()
export class CardsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateCardDto) {
    return this.prisma.card.create({
      data: {
        nombre: data.nombre,
        nivelPoder: data.nivelPoder,
        imagenUrl: data.imagenUrl,
        type: { connect: { id: data.typeId } },
        city: { connect: { id: data.cityId } },
      },
      include: { type: true, city: true },
    });
  }

  async findAll() {
    return this.prisma.card.findMany({ include: { type: true, city: true } });
  }

  async findOne(id: number) {
    const card = await this.prisma.card.findUnique({
      where: { id },
      include: { type: true, city: true },
    });
    if (!card) throw new NotFoundException('Card not found');
    return card;
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.card.delete({ where: { id } });
  }

  async update(id: number, data: UpdateCardDto) {
    const existingCard = await this.prisma.card.findUnique({
      where: { id },
    });

    if (!existingCard) {
      throw new NotFoundException(`Card with ID ${id} not found`);
    }

    return this.prisma.card.update({
      where: { id },
      data,
      include: {
        type: true,
        city: true,
      },
    });
  }
}
