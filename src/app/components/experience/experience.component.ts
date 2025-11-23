import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {
  experiences = [
    {
      company: 'Expeditors International Pvt. Ltd',
      role: 'Associate Developer',
      period: 'January 2022 – Present',
      description: [
        'Collaborated with business analysts to analyze requirements and develop user stories for full-stack web applications using Spring Boot and Angular.',
        'Resolved multiple UI bugs and implemented QA feedback, maintaining 99.5% application uptime and significantly improving user experience.',
        'Enhanced application security by identifying and fixing vulnerabilities while managing dependency lifecycles across multiple microservices.',
        'Led successful technology upgrades including Angular 16 → 20, Spring Boot 2.5 → 3.1.2, and Java 7 → 17, resulting in a 30% performance improvement.',
        'Innovated a Python-based tool, Automatic Dependency Upgrader, automating third-party dependency updates in Spring Boot projects and reducing manual upgrade efforts by 70% under RTR optimization initiatives.',
        'Implemented structured logging and monitoring using Kibana for real-time application insights and faster issue resolution.'
      ]
    },
    {
      company: 'Novolytics',
      role: 'SDE Associate',
      period: 'October 2021 - December 2021',
      description: [
        'Contributed to the development of AI applications by building robust APIs.',
        'Gained hands-on experience in React for frontend development and SQL for data management.',
        'Successfully completed internship as a Software Development Engineer Intern, enhancing problem-solving and teamwork skills.'
      ]
    }
  ];
}
