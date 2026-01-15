import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { SistemModule } from './sistem/sistem.module';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'millitary',
      autoLoadModels: true,
      synchronize: true,
    }),SistemModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
