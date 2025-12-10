import { Controller } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // @Post()
  // async create(@Body() createUserDto: Prisma.UserCreateInput) {
  //   const result = await this.usersService.create(createUserDto);
  //   return result;
  // }

  // @Get()
  // async findAll() {
  //   const result = await this.usersService.findAll();
  //   return result;
  // }
}
