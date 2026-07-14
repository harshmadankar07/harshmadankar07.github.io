import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Edu {
  degree: string;
  school: string;
  year: string;
  score: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss'
})
export class EducationComponent {
  education: Edu[] = [
    {
      degree: 'Master of Computer Application (MCA)',
      school: 'VMV Commerce, JMT Arts & JJP Science College, Nagpur',
      year: '2025',
      score: 'CGPA 7.66'
    },
    {
      degree: 'Bachelor of Computer Application (BCA)',
      school: 'Dhute Bandhu Science College, Gondia',
      year: '2023',
      score: 'CGPA 7.73'
    }
  ];

  certifications = [
    {
      name: 'Angular Internship Certificate',
      issuer: 'ThinkerSteps Technologies Pvt. Ltd.',
      detail: 'Recognized for contributions to Angular-based ERP modules, REST API integration, and UI performance improvements.'
    }
  ];
}
