import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class CatsService {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(data: Prisma.CatCreateInput) {
    try {
      const cat = await this.databaseService.cat.create({ data });
      return cat; // or this.transform(cat) if you have that method
    } catch (error) {
      console.log(error);
    }
  }

  async findAll() {
    return this.databaseService.cat.findMany({ where: { isDeleted: false } });
  }

  async findOne(id: string) {
    return this.databaseService.cat.findUnique({
      where: { id, isDeleted: false },
    });
  }
}
