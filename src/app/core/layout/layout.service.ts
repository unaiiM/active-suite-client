import { Injectable, signal } from '@angular/core';

/** Global UI state for the app shell. */
@Injectable({ providedIn: 'root' })
export class LayoutService {
  private readonly sidebarOpenState = signal(false);

  /** Whether the off-canvas sidebar is open (only applies below the `lg` breakpoint). */
  readonly sidebarOpen = this.sidebarOpenState.asReadonly();

  toggleSidebar(): void {
    this.sidebarOpenState.update((open) => !open);
  }

  closeSidebar(): void {
    this.sidebarOpenState.set(false);
  }
}
