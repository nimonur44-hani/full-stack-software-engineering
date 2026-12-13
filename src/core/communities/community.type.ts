
export interface Community {
  id: string;
  name: string;
  description: string;
  type: string;
  createdAt: string;
}

export interface CreateCommunityInput {
  name: string;
  description: string;
  type: string;
}
