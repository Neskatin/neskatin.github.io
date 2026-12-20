import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from '../../sections/about/about';
import { Contact } from '../../sections/contact/contact';
import { Experience } from '../../sections/experience/experience';
import { Hero } from '../../sections/hero/hero';
import { Projects } from '../../sections/projects/projects';
import { Skills } from '../../sections/skills/skills';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Skills, Projects, Experience, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero id="top" />
    <app-about id="about" class="section" />
    <app-skills id="skills" class="section" />
    <app-projects id="projects" class="section" />
    <app-experience id="experience" class="section" />
    <app-contact id="contact" class="section" />
  `,
})
export class Home {}
