import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <ul>
        @for (s of data.socials; track s.url) {
          <li>
            <a [href]="s.url" target="_blank" rel="noopener" [attr.aria-label]="s.label">
              <app-icon [name]="s.icon" [size]="18" />
            </a>
          </li>
        }
      </ul>
      <p class="end display" aria-hidden="true">The end… for now.</p>
      <p>© {{ year }} {{ data.name }} · Built with Angular &amp; a lot of ink</p>
    </div>
  `,
  styles: `
    :host {
      display: block;
      padding: 2.5rem 0;
      border-top: var(--stroke) solid var(--line);
      background: var(--bg-2);
      text-align: center;
    }
    ul {
      display: flex;
      justify-content: center;
      gap: 1.25rem;
      list-style: none;
      padding: 0;
      margin: 0 0 1rem;
    }
    .end {
      font-family: var(--font-display);
      font-size: 1.6rem;
      letter-spacing: 0.05em;
      color: var(--accent);
      margin-bottom: 0.5rem;
    }
    a {
      color: var(--text);
      &:hover {
        color: var(--accent);
      }
    }
    p {
      margin: 0;
      font-size: 0.85rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }
  `,
})
export class Footer {
  protected readonly data = PORTFOLIO;
  protected readonly year = new Date().getFullYear();
}
