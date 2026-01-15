import { Module } from '@nestjs/common';
import { SistemService } from './sistem.service';
import { SistemController } from './sistem.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Item } from './entities/sistem.entity';

@Module({
  imports: [SequelizeModule.forFeature([Item])],
  controllers: [SistemController],
  providers: [SistemService],
  exports: [SistemService]
})
export class SistemModule {}
