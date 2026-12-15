

import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service.js';

@Controller('communities')
export class CommunitiesController {
  constructor(
    private readonly communitiesService: CommunitiesService,
  ) {}

  // GET /api/communities
  // GET /api/communities?search=keyword
  @Get()
  findAll(@Query('search') search?: string) {
    return this.communitiesService.findAll(search);
  }

  // GET /api/communities/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.communitiesService.findOne(id);
  }

  // POST /api/communities
  @Post()
  create(
    @Body()
    body: {
      name: string;
      description: string;
      type: string;
    },
  ) {
    return this.communitiesService.create(body);
  }
}
