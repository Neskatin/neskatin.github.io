import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly groups = PORTFOLIO.skills;
  /** Header strip colours, cycled per card. */
  protected readonly tones = ['var(--red)', 'var(--blue)', 'var(--amber)', 'var(--cream)'];
}
