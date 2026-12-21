import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { HeaderComponent } from '../header/header.component';
import { LayoutService } from '../layout.service';
import { SidebarComponent } from '../sidebar/sidebar.component';

/** App layout: sidebar navigation, header and the routed page. */
@Component({
  selector: 'app-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
  host: {
    '(document:keydown.escape)': 'layout.closeSidebar()',
  },
})
export class ShellComponent {
  private readonly router = inject(Router);
  protected readonly layout = inject(LayoutService);

  protected readonly pageTitle = signal(this.resolvePageTitle());

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.pageTitle.set(this.resolvePageTitle());
        this.layout.closeSidebar();
      });
  }

  /** Title of the deepest active route (the `title` in app.routes.ts). */
  private resolvePageTitle(): string {
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    return route.title ?? '';
  }
}
