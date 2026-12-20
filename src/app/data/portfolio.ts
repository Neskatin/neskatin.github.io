/**
 * All portfolio content lives here.
 * Edit this file to update the site — the components only render what's defined below.
 */

export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'mail' | 'x' | 'mastodon' | 'web';
}

export interface SkillGroup {
  title: string;
  /** One-liner shown under the group title. */
  blurb: string;
  skills: string[];
}

export interface Principle {
  title: string;
  text: string;
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface Portfolio {
  name: string;
  firstName: string;
  /** Short role lines shown in the hero. Multiple entries rotate with a typing effect. */
  roles: string[];
  /** Big badge shown next to the portrait. */
  title: string;
  tagline: string;
  /** Speech bubble next to the hero portrait. */
  quote: string;
  location: string;
  email: string;
  githubUser: string;
  about: string[];
  principles: Principle[];
  socials: SocialLink[];
  skills: SkillGroup[];
  projects: Project[];
  experience: Experience[];
}

export const PORTFOLIO: Portfolio = {
  name: 'Alexander Wissmann',
  firstName: 'Alex',
  roles: ['Head of Engineering', 'Software Architect', 'Developer at heart'],
  title: 'Head of Engineering',
  tagline:
    'I build high-performing engineering teams and the scalable software architectures they ship — without ever losing touch with the code.',
  quote: "Let's build great software — and great teams!",
  location: 'Zürich, Switzerland',
  email: 'alex@wissmann.dev',
  githubUser: 'Neskatin',
  about: [
    "I'm Alex — a software developer, software architect and Head of Engineering based in Zürich, Switzerland. My work lives where code, architecture and people meet: designing systems that scale and building teams that love shipping them.",
    'As Head of Engineering I set the technical direction, grow engineers into leaders and make sure architecture decisions serve the product — not the other way around.',
    'I still write code. The best architecture decisions are made close to the keyboard, and staying hands-on keeps me honest about what really works.',
  ],
  principles: [
    {
      title: 'People first',
      text: 'Great software comes from empowered teams with clear ownership, trust and room to grow.',
    },
    {
      title: 'Architecture is a team sport',
      text: 'Decisions are made transparently, documented and kept as reversible as possible.',
    },
    {
      title: 'Ship small, learn fast',
      text: 'Continuous delivery and tight feedback loops beat big-bang releases every time.',
    },
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com/Neskatin', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/TODO', icon: 'linkedin' },
    { label: 'Email', url: 'mailto:alex@wissmann.dev', icon: 'mail' },
  ],
  skills: [
    {
      title: 'Leadership',
      blurb: 'Building and scaling teams that deliver.',
      skills: [
        'Engineering Management',
        'Technical Strategy',
        'Hiring & Mentoring',
        'Org Design',
        'Agile & Lean',
      ],
    },
    {
      title: 'Architecture',
      blurb: 'Systems designed to grow and to change.',
      skills: [
        'Distributed Systems',
        'Domain-Driven Design',
        'Event-Driven Architecture',
        'API Design',
        'Cloud-Native',
      ],
    },
    {
      title: 'Engineering',
      blurb: 'Hands-on, from backend to frontend.',
      skills: ['C# / .NET', 'TypeScript', 'Angular', 'RxJS & Signals', 'Node.js', 'SQL'],
    },
    {
      title: 'Platform & DevOps',
      blurb: 'Automate everything worth repeating.',
      skills: ['CI/CD', 'GitHub Actions', 'Docker', 'Linux', 'Observability', 'Testing'],
    },
  ],
  projects: [
    {
      name: 'Portfolio',
      description:
        'This site — an Angular single-page app with a comic-book twist, deployed to GitHub Pages via GitHub Actions.',
      tags: ['Angular', 'TypeScript', 'SCSS'],
      repoUrl: 'https://github.com/Neskatin/neskatin.github.io',
      liveUrl: 'https://alex.wissmann.dev',
    },
    {
      name: 'TODO: Project name',
      description: 'TODO: Describe what it does, the problem it solves, and your role.',
      tags: ['TODO'],
    },
  ],
  experience: [
    {
      role: 'Head of Engineering',
      company: 'TODO: Company',
      period: 'TODO — Present',
      description:
        'Leading the engineering organisation: technical strategy, architecture and growing the teams behind the product.',
      highlights: ['TODO: A concrete achievement', 'TODO: Another one'],
    },
    {
      role: 'Software Architect',
      company: 'TODO: Company',
      period: 'TODO — TODO',
      description: 'TODO: Systems you designed and the impact they had.',
    },
    {
      role: 'Software Developer',
      company: 'TODO: Company',
      period: 'TODO — TODO',
      description: 'TODO: Where it all started.',
    },
  ],
};
