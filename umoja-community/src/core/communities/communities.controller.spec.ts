
import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesController } from './communities.controller.js';
import { CommunitiesService } from './communities.service.js';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [CommunitiesService],
    }).compile();

    controller = module.get<CommunitiesController>(
      CommunitiesController,
    );

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all communities', () => {
    service.create({
      name: 'Umoja Developers',
      description: 'Developers community',
      type: 'Technology',
    });

    expect(controller.findAll()).toHaveLength(1);
  });

  it('should search communities by name', () => {
    service.create({
      name: 'Umoja Developers',
      description: 'Developers community',
      type: 'Technology',
    });

    const result = controller.findAll('umoja');

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Umoja Developers');
  });

  it('should return a community by ID', () => {
    const created = service.create({
      name: 'Umoja Developers',
      description: 'Developers community',
      type: 'Technology',
    });

    expect(controller.findOne(created.id)).toEqual(created);
  });

  it('should create a new community', () => {
    const result = controller.create({
      name: 'Kakuma Youth',
      description: 'Youth community',
      type: 'Social',
    });

    expect(result.name).toBe('Kakuma Youth');
    expect(result.id).toBeDefined();
  });
});
