import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  year = new Date().getFullYear();

  links = [
    { label: 'Email', value: 'harshmadankar07@gmail.com', href: 'mailto:harshmadankar07@gmail.com' },
    { label: 'Phone', value: '+91 73788 78335', href: 'tel:+917378878335' },
    { label: 'LinkedIn', value: 'linkedin.com/in/harsh-madankar', href: 'https://linkedin.com/in/harsh-madankar' },
    { label: 'Location', value: 'Nagpur, Maharashtra, India', href: null }
  ];
}
