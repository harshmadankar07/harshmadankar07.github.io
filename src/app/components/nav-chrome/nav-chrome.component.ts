import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav-chrome',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav-chrome.component.html',
  styleUrl: './nav-chrome.component.scss'
})
export class NavChromeComponent {
  scrolled = false;
  menuOpen = false;

  tabs = [
    { id: 'overview', label: 'overview.ts' },
    { id: 'experience', label: 'experience.log' },
    { id: 'projects', label: 'projects.json' },
    { id: 'skills', label: 'skills.css' },
    { id: 'audit', label: 'audit.report' },
    { id: 'contact', label: 'contact.sh' }
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 8;
  }

  go(id: string) {
    this.menuOpen = false;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
