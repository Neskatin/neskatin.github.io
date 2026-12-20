import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { GithubService } from '../../core/github.service';
import { PORTFOLIO } from '../../data/portfolio';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [Icon, RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly featured = PORTFOLIO.projects;
  protected readonly githubUser = PORTFOLIO.githubUser;
  protected readonly repos = toSignal(inject(GithubService).latestRepos(PORTFOLIO.githubUser));
}
