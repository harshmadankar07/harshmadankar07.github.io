import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  name: string;
  kind: string;
  summary: string;
  bullets: string[];
  stack: string[];
  link?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      name: 'JMS — Jewelry ERP System',
      kind: 'Cloud-based ERP',
      summary: 'Inventory, invoicing, and customer management for a jewelry business, with real-time stock tracking.',
      bullets: [
        'Built reusable Angular components and services for inventory, invoicing, and customer management.',
        'Implemented reorder triggers, sales/return processing, and a faster-entry reporting UI.',
        'Designed an IndexedDB caching layer wired to RxJS Observables for dropdown/master data, plus LocalStorage for user preferences.',
        'Cut repeated API calls through lazy-loaded modules, OnPush change detection, and trackBy-based list rendering.'
      ],
      stack: ['Angular', 'RxJS', 'IndexedDB', 'REST APIs']
    },
    {
      name: 'WhatsApp CRM & Broadcast Messaging',
      kind: 'CRM module',
      summary: 'Real-time messaging and bulk broadcast to segmented leads using predefined templates.',
      bullets: [
        'Built conversation tracking and a broadcast system for bulk messaging to segmented leads.',
        'Integrated REST APIs for message handling, delivery-status tracking, and contact management with RxJS-driven state.',
        'Created reusable chat interface, broadcast configuration panel, and contact-selection components with activity logs.'
      ],
      stack: ['Angular', 'RxJS', 'REST APIs', 'Reactive Forms']
    },
    {
      name: 'Angular 18 Boilerplate',
      kind: 'Open-source starter kit',
      summary: 'A production-ready Angular 18 starter with standalone components, signal-based state, and a scalable folder structure — built to skip the setup tax on every new project.',
      bullets: [
        'Standalone components with the new control flow (@if, @for, @defer) and OnPush change detection throughout.',
        'Signal-based state via @ngrx/signals — a UserStore with computed signals, no NgRx store boilerplate.',
        'JWT auth with functional guards (authGuard, guestGuard, adminGuard) and role-based access control.',
        'HTTP layer with a generic API service plus auth/error interceptors, and a proxy config for local API dev.',
        'Reusable UI kit (Button, Modal, Loader, Toast), custom directives/pipes, and SCSS 7-1 architecture with environment-based configs.',
        'ESLint + Prettier with Husky pre-commit hooks, Karma/Jasmine specs, Compodoc docs, and bundle analysis built in.'
      ],
      stack: ['Angular 18', 'Signals', 'TypeScript', 'SCSS'],
      link: 'https://github.com/harshmadankar-office/Angular-Boilerplate-v18'
    }
  ];
}