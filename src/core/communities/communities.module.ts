import { CommunitiesController } from "./communities.controller.js";
import { CommunitiesService } from "./communities.service.js";

export class CommunitiesModule {
  readonly service = new CommunitiesService();
  readonly controller = new CommunitiesController(this.service);
}
