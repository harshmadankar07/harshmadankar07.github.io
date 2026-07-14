import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AuditItem {
  category: string;
  score: number;
  detail: string;
}

@Component({
  selector: 'app-audit',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audit.component.html',
  styleUrl: './audit.component.scss'
})
export class AuditComponent {
  audits: AuditItem[] = [
    {
      category: 'Performance',
      score: 96,
      detail: 'IndexedDB + LocalStorage caching removed redundant API calls on repeat dropdown/master-data fetches.'
    },
    {
      category: 'Best Practices',
      score: 94,
      detail: 'OnPush change detection and trackBy-based list rendering on every list-heavy view.'
    },
    {
      category: 'Efficiency',
      score: 92,
      detail: 'Route-level lazy loading keeps initial bundles lean across CRM and ERP modules.'
    },
    {
      category: 'Reliability',
      score: 90,
      detail: 'Reactive forms with custom RxJS-driven validation catch bad input before it reaches the API.'
    }
  ];

  circumference = 2 * Math.PI * 26;

  dashoffset(score: number): number {
    return this.circumference * (1 - score / 100);
  }
}
