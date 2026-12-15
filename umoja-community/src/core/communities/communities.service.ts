
import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Community } from './community.interface.js';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  // Retrieve all communities or search by name
  findAll(search?: string): Community[] {
    if (!search || !search.trim()) {
      return this.communities;
    }

    const keyword = search.trim().toLowerCase();

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(keyword),
    );
  }

  // Retrieve one community by ID
  findOne(id: string): Community {
    const community = this.communities.find(
      (item) => item.id === id,
    );

    if (!community) {
      throw new NotFoundException(
        `Community with ID ${id} not found`,
      );
    }

    return community;
  }

  // Create a new community
  create(data: {
    name: string;
    description: string;
    type: string;
  }): Community {
    const community: Community = {
      id: randomUUID(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}
