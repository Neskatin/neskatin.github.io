import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ThemeService } from '../../core/theme.service';
import { PORTFOLIO } from '../../data/portfolio';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-header',
  imports: [Icon, NgOptimizedImage],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'onScroll()', '[class.scrolled]': 'scrolled()' },
})
export class Header {
  protected readonly theme = inject(ThemeService);
  protected readonly initials = PORTFOLIO.name
    .split(' ')
    .map((p) => p[0])
    .join('');
  protected readonly links = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }
}
