import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
  afterNextRender,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PORTFOLIO } from '../../data/portfolio';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-hero',
  imports: [Icon, NgOptimizedImage],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly data = PORTFOLIO;
  protected readonly typed = signal('');
  protected readonly firstNamePart = this.data.name.split(' ')[0];
  protected readonly lastNamePart = this.data.name.split(' ').slice(1).join(' ');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.typed.set(this.data.roles[0] ?? '');
        return;
      }
      const timer = this.startTyping();
      destroyRef.onDestroy(() => clearTimeout(timer.id));
    });
  }

  /** Simple type / delete loop over the configured roles. */
  private startTyping() {
    const roles = this.data.roles;
    const timer = { id: 0 as ReturnType<typeof setTimeout> | 0 };
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const word = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      this.typed.set(word.slice(0, charIndex));

      let delay = deleting ? 40 : 90;
      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
      }
      timer.id = setTimeout(tick, delay);
    };
    tick();
    return timer;
  }
}
