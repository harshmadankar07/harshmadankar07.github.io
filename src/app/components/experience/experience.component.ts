import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Role {
  title: string;
  company: string;
  location: string;
  period: string;
  status: 'active' | 'complete';
  widthPct: number;
  bullets: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  roles: Role[] = [
    {
      title: 'Angular Developer Trainee',
      company: 'ThinkerSteps Technologies Pvt. Ltd.',
      location: 'Nagpur, Maharashtra',
      period: 'Jan 2026 — Present',
      status: 'active',
      widthPct: 100,
      bullets: [
        'Built reusable Angular components for a production CRM — dashboards and activity tracking.',
        'Integrated REST APIs for real-time data updates; implemented reactive forms with RxJS operators and custom validation.',
        'Developed interactive UIs with efficient state handling for lead and customer management workflows.',
        'Implemented IndexedDB and LocalStorage caching for dropdown/master data, cutting redundant API calls and improving load performance.',
        'Applied lazy loading, OnPush change detection, and trackBy functions to improve rendering efficiency.'
      ]
    },
    {
      title: 'Angular Developer Intern',
      company: 'ThinkerSteps Technologies Pvt. Ltd.',
      location: 'Nagpur, Maharashtra',
      period: 'Jul 2025 — Jan 2026',
      status: 'complete',
      widthPct: 62,
      bullets: [
        'Developed responsive, reusable Angular components and integrated REST APIs with optimized data handling.',
        'Configured Angular routing, implemented two-way data binding, and built dynamic reactive forms.',
        'Collaborated with cross-functional teams using Angular CLI and TypeScript to deliver feature modules on deadline.'
      ]
    }
  ];
}
