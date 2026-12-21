import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TargetSwitcherComponent } from './components/target-switcher/target-switcher.component';
import { NAV_ITEMS } from './nav-items';

/** Side navigation: logo, primary menu and the active target. */
@Component({
  selector: 'app-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, TargetSwitcherComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  protected readonly navItems = NAV_ITEMS;
}
