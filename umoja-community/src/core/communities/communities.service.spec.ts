
import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(() => {
    service = new CommunitiesService();
  });

  describe('create', () => {
    it('should create a new community', () => {
      const community = service.create({
        name: 'Umoja Developers',
        description: 'A community for software developers',
        type: 'Technology',
      });

      expect(community).toBeDefined();
      expect(community.id).toBeDefined();
      expect(community.name).toBe('Umoja Developers');
      expect(community.description).toBe(
        'A community for software developers',
      );
      expect(community.type).toBe('Technology');
      expect(community.createdAt).toBeInstanceOf(Date);
    });
  });

  describe('findAll', () => {
    it('should return an empty array when no communities exist', () => {
      expect(service.findAll()).toEqual([]);
    });

    it('should return all communities', () => {
      service.create({
        name: 'Umoja Developers',
        description: 'Developers community',
        type: 'Technology',
      });

      service.create({
        name: 'Kakuma Youth',
        description: 'Youth community',
        type: 'Social',
      });

      expect(service.findAll()).toHaveLength(2);
    });

    it('should search communities by name', () => {
      service.create({
        name: 'Umoja Developers',
        description: 'Developers community',
        type: 'Technology',
      });

      service.create({
        name: 'Kakuma Youth',
        description: 'Youth community',
        type: 'Social',
      });

      const result = service.findAll('umoja');

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Umoja Developers');
    });

    it('should search without considering letter case', () => {
      service.create({
        name: 'Umoja Developers',
        description: 'Developers community',
        type: 'Technology',
      });

      expect(service.findAll('UMOJA')).toHaveLength(1);
    });
  });

  describe('findOne', () => {
    it('should return a community using its ID', () => {
      const created = service.create({
        name: 'Umoja Developers',
        description: 'Developers community',
        type: 'Technology',
      });

      const result = service.findOne(created.id);

      expect(result).toEqual(created);
    });

    it('should throw NotFoundException for a missing ID', () => {
      expect(() => service.findOne('invalid-id')).toThrow(
        NotFoundException,
      );
    });
  });
});
