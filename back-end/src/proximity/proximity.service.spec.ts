import { Test, TestingModule } from '@nestjs/testing';
import { ProximityService } from './proximity.service';

describe('ProximityService', () => {
  let service: ProximityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProximityService],
    }).compile();

    service = module.get<ProximityService>(ProximityService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
