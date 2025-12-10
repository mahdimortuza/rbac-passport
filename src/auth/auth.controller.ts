import { Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { Role } from 'src/common/enums/role.enum';
import { AuthService } from './auth.service';
import { Roles } from './decorators/roles.decorator';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { RolesGuard } from './guards/roles.guard';

export interface RequestWithUser extends Request {
  user: {
    userId: number;
    email: string;
    username: string;
    role: Role;
  };
}

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  login(@Request() req: RequestWithUser) {
    return this.authService.login(req.user); // req.user is now typed
  }

  @Get('profile')
  @Roles(Role.Admin)
  @UseGuards(JwtAuthGuard, RolesGuard)
  getProfile(@Request() req: RequestWithUser) {
    return req.user;
  }

  @Get('greet')
  @Roles(Role.User)
  @UseGuards(JwtAuthGuard, RolesGuard)
  getGreetings(@Request() req: RequestWithUser) {
    return `Hello ${req.user.email}, welcome back!`;
  }
}
