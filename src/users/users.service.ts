/* eslint-disable @typescript-eslint/require-await */
import { Injectable } from '@nestjs/common';
import { Role } from 'src/common/enums/role.enum';

// Define a proper user type
export interface User {
  userId: number;
  username: string;
  email: string;
  password: string;
  role: Role;
}

@Injectable()
export class UsersService {
  private readonly users: User[] = [
    {
      userId: 1,
      username: 'john',
      password: 'changeme',
      email: 'john@example.com',
      role: Role.Admin, // admin user
    },
    {
      userId: 2,
      username: 'maria',
      password: 'guess',
      email: 'maria@example.com',
      role: Role.User, // regular user
    },
  ];

  async findOne(email: string): Promise<User | undefined> {
    return this.users.find((user) => user.email === email);
  }
}
