import { Module } from '@nestjs/common';
import { AuthModule } from 'src/auth/auth.module';
import { DatabaseModule } from 'src/database/database.module';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';

@Module({
  imports: [DatabaseModule, AuthModule],
  exports: [CatsService],
  providers: [CatsService],
  controllers: [CatsController],
})
export class CatsModule {}
