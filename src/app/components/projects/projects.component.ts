import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  projects = [
    {
      title: 'Automatic Map Document Creation',
      award: '🏆 Winner – Innovation & Business Value Awards (2025)',
      description: 'Led development of an AI-assisted tool to automatically generate EDI mapping documents from client specifications and canonical schemas, reducing manual mapping effort and onboarding time.',
      tech: ['AI', 'Python', 'Automation'],
      link: '#'
    },
    {
      title: 'Automatic Dependency Upgrader',
      award: '🏆 Winner – Innovation & Business Value Awards (2024)',
      description: 'Designed and implemented a Python-based automation framework to sequentially upgrade 3rd party dependencies in Spring Boot applications, enabling rollback on failures and comprehensive logging.',
      tech: ['Python', 'Spring Boot', 'DevOps'],
      link: '#'
    }
  ];
}
