import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillItem {
  key: string;
  label: string;
}

interface SkillGroup {
  selector: string;
  items: SkillItem[];
}

function toKey(label: string): string {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function build(labels: string[]): SkillItem[] {
  return labels.map(label => ({ key: toKey(label), label }));
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  groups: SkillGroup[] = [
    {
      selector: '.languages',
      items: build(['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'OOP'])
    },
    {
      selector: '.frameworks',
      items: build(['Angular', 'RxJS', 'Angular Signals', 'Standalone Components', 'Bootstrap', 'Angular CLI'])
    },
    {
      selector: '.web-development',
      items: build(['REST API Integration', 'Reactive Forms', 'Data Binding', 'Routing', 'Dependency Injection', 'Responsive Design'])
    },
    {
      selector: '.performance',
      items: build(['IndexedDB', 'LocalStorage', 'Client-Side Caching', 'Lazy Loading', 'OnPush Change Detection'])
    },
    {
      selector: '.tooling',
      items: build(['Git', 'GitHub', 'VS Code', 'Browser DevTools'])
    }
  ];
}
