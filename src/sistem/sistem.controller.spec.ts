import { Test, TestingModule } from '@nestjs/testing';
import { SistemController } from './sistem.controller';
import { SistemService } from './sistem.service';

describe('SistemController', () => {
  let controller: SistemController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SistemController],
      providers: [SistemService],
    }).compile();

    controller = module.get<SistemController>(SistemController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
