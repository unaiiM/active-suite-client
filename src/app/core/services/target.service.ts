import { Injectable, computed, signal } from '@angular/core';

/** The engagement target currently being worked on. */
export interface Target {
  readonly id: string;
  readonly name: string;
  readonly nodeCount: number;
}

@Injectable({ providedIn: 'root' })
export class TargetService {
  // Placeholder until targets come from the API.
  private readonly active = signal<Target | null>({ id: 'target-1', name: 'Target 1', nodeCount: 0 });

  readonly activeTarget = this.active.asReadonly();
  readonly nodeCountLabel = computed(() => {
    const count = this.active()?.nodeCount ?? 0;
    return `${count} ${count === 1 ? 'Node' : 'Nodes'}`;
  });

  clearActiveTarget(): void {
    this.active.set(null);
  }
}
