import { randomUUID } from "node:crypto";
import type { Community, CreateCommunityInput } from "./community.type.js";

export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) return this.communities;

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  findOne(id: string): Community | undefined {
    return this.communities.find((community) => community.id === id);
  }

  create(input: CreateCommunityInput): Community {
    const community: Community = {
      id: randomUUID(),
      name: input.name,
      description: input.description,
      type: input.type,
      createdAt: new Date().toISOString(),
    };

    this.communities.push(community);
    return community;
  }
}
