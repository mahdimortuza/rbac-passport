// src/cats/cats.controller.ts
import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { Request } from 'express';
import { Prisma, User } from 'generated/prisma';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { CatsService } from './cats.service';

// Extend Express Request to include authenticated user
export interface AuthenticatedRequest extends Request {
  user?: Omit<User, 'password'>;
}

@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  // Public route to create a cat (no JWT required)
  @Post()
  async create(@Body() createCatDto: Prisma.CatCreateInput) {
    const result = await this.catsService.create(createCatDto);
    return result;
  }

  @Get()
  @Roles(Role.Admin)
  async findAll(@Req() req: AuthenticatedRequest) {
    console.log('Authenticated user:', req.user);

    const result = await this.catsService.findAll();
    return result;
  }

  // Protected route, JWT required
  // @Get()
  // @UseGuards(AuthGuard('jwt'))
  // async findAll(@Req() req: AuthenticatedRequest) {
  //   console.log('Authenticated user:', req.user);

  //   const result = await this.catsService.findAll();
  //   return result;
  // }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.catsService.findOne(id);
  }
}
