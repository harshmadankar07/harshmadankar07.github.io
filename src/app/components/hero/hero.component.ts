import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  focusMetrics = [
    { label: 'Redundant API calls', value: 'cut via IndexedDB cache' },
    { label: 'Render efficiency', value: 'OnPush + trackBy' },
    { label: 'Bundle delivery', value: 'route-level lazy loading' }
  ];

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  downloadResume() {
    const link = document.createElement('a');
    link.href = '/HarshMadankar.pdf';
    link.download = 'Harsh_Madankar_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
