import { Test, TestingModule } from '@nestjs/testing';
import { SistemService } from './sistem.service';

describe('SistemService', () => {
  let service: SistemService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SistemService],
    }).compile();

    service = module.get<SistemService>(SistemService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
