import { ThreadUseCase } from "src/core/useCases/ThreadUseCase.base";
import type { ThreadRef } from "@meal/contracts";

export class LeaveThreadUseCase extends ThreadUseCase<
  ThreadRef,
  void
> {
  async executeThread(): Promise<void> {}
}
