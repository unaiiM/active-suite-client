import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { LayoutService } from '../layout.service';

/** Top bar: page title, page-specific toolbar slot, notifications and user menu. */
@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly layout = inject(LayoutService);

  readonly pageTitle = input.required<string>();
  readonly userName = input('Administrator');
}
