import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { VerifyProductDto } from './dto/verify-product.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateProductDto) {
    return this.prisma.product.create({
      data: {
        title: data.title,
        description: data.description,
        price: Number(data.price),
        supplierId: data.supplierId,
      },
      include: {
        supplier: true,
      },
    });
  }

  findAll() {
    return this.prisma.product.findMany({
      include: {
        supplier: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  verify(id: string, data: VerifyProductDto) {
    return this.prisma.product.update({
      where: { id },
      data: {
        status: data.status,
      },
      include: {
        supplier: true,
      },
    });
  }
}