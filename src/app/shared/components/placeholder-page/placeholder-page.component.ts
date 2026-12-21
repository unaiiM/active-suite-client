import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

/** Temporary empty state for sections that are not built yet. Shows the route's title. */
@Component({
  selector: 'app-placeholder-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './placeholder-page.component.scss',
  template: `
    <div class="placeholder">
      <p class="placeholder__title">{{ title }}</p>
      <p class="placeholder__text">This section hasn't been built yet.</p>
    </div>
  `,
})
export class PlaceholderPageComponent {
  protected readonly title = inject(ActivatedRoute).snapshot.title ?? '';
}
