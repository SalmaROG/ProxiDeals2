import { Test, TestingModule } from '@nestjs/testing';
import { ProximityController } from './proximity.controller';

describe('ProximityController', () => {
  let controller: ProximityController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProximityController],
    }).compile();

    controller = module.get<ProximityController>(ProximityController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
