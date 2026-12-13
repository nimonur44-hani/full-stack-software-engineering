import type {
  Community,
  CreateCommunityInput,
} from "./community.type.js";

import { CommunitiesService } from "./communities.service.js";

export class CommunitiesController {
  constructor(private readonly service: CommunitiesService) {}

  findAll(search?: string): Community[] {
    return this.service.findAll(search);
  }

  findOne(id: string): Community | undefined {
    return this.service.findOne(id);
  }

  create(input: CreateCommunityInput): Community {
    return this.service.create(input);
  }
}
