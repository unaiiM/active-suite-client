import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TargetService } from '../../../../services/target.service';

/** Sidebar footer card showing the active engagement target, with a button to leave it. */
@Component({
  selector: 'app-target-switcher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './target-switcher.component.html',
  styleUrl: './target-switcher.component.scss',
})
export class TargetSwitcherComponent {
  private readonly targets = inject(TargetService);

  protected readonly activeTarget = this.targets.activeTarget;
  protected readonly nodeCountLabel = this.targets.nodeCountLabel;

  protected leaveTarget(): void {
    this.targets.clearActiveTarget();
  }
}
